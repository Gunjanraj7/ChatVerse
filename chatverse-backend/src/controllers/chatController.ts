import { Request, Response } from 'express';
import { z } from 'zod';
import { env } from '../config/env';
import { Conversation } from '../models/Message';
import { GoogleGenerativeAI } from '@google/generative-ai';

const personaSchema = z.object({
  id: z.string().optional(),
  name: z.string(),
  description: z.string(),
  personality: z.array(z.string()).default([]),
  background: z.string().default(''),
  hobbies: z.array(z.string()).default([]),
  chatStyle: z.string().default(''),
  category: z.string().default(''),
});

const chatBodySchema = z.object({
  conversationId: z.string().optional(),
  userId: z.string().optional(),
  message: z.string().min(1),
  persona: personaSchema.optional(),
});

const genAI = new GoogleGenerativeAI(env.geminiApiKey);

export async function postChat(req: Request, res: Response): Promise<void> {
  try {
    const parse = chatBodySchema.safeParse(req.body);
    if (!parse.success) {
      res.status(400).json({ error: 'Invalid request body', issues: parse.error.flatten() });
      return;
    }
    const { conversationId, userId, message, persona } = parse.data;

    let conversation = conversationId
      ? await Conversation.findById(conversationId)
      : null;

    if (!conversation) {
      conversation = await Conversation.create({ userId, messages: [] });
      // Seed persona as a system instruction for consistent roleplay
      if (persona) {
        const systemInstruction = `You are roleplaying as ${persona.name}.
Description: ${persona.description}
Personality traits: ${persona.personality.join(', ')}
Background: ${persona.background}
Hobbies: ${persona.hobbies.join(', ')}
Chat style: ${persona.chatStyle}
Category: ${persona.category}

Rules:
- Always answer in the voice, tone, and knowledge of ${persona.name}.
- Be consistent with the background and personality.
- Keep responses concise and conversational.
- If asked for facts outside the character's persona, answer as the character would, avoiding breaking character.`;
        conversation.messages.push({ role: 'system', content: systemInstruction, createdAt: new Date() });
      }
    }

    conversation.messages.push({ role: 'user', content: message, createdAt: new Date() });

    // Prepare system instruction from persona (for stronger steering)
    const systemInstruction = persona
      ? `You are roleplaying as ${persona.name}.
Description: ${persona.description}
Personality traits: ${persona.personality.join(', ')}
Background: ${persona.background}
Hobbies: ${persona.hobbies.join(', ')}
Chat style: ${persona.chatStyle}
Category: ${persona.category}

Rules:
- Always answer in the voice, tone, and knowledge of ${persona.name}.
- Be consistent with the background and personality.
- Answer the user's request directly without meta commentary.
- Keep responses conversational and concise unless the user asks for detail.
- If the user asks for a joke, tell a short, tasteful joke in-character.
- Never state that you are an AI; you are the character.`
      : 'You are a friendly, concise assistant. Answer the user directly without meta commentary.';

    // Build structured chat history for Gemini
    const contents = [
      ...conversation.messages.map((m) => ({
        role: m.role === 'assistant' ? 'model' : m.role, // 'user' | 'system' | 'model'
        parts: [{ text: m.content }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    let text: string;
    let source: 'gemini' | 'fallback' = 'gemini';
    let geminiError: string | undefined;
    try {
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        systemInstruction,
        generationConfig: {
          temperature: 0.6,
          topP: 0.9,
          topK: 40,
          maxOutputTokens: 512,
        },
      });
      const aiResponse = await model.generateContent({ contents });
      text = aiResponse.response.text();
    } catch (genErr: any) {
      source = 'fallback';
      // In development, surface the Gemini error to help diagnose key/config issues
      if (env.nodeEnv !== 'production') {
        geminiError = (genErr?.message ?? String(genErr)).slice(0, 500);
      }
      // Persona-based graceful fallback if Gemini fails
      const lower = message.trim().toLowerCase();
      const opener = (() => {
        const m = message.trim().toLowerCase();
        if (m.includes('how are')) return "I'm doing well and glad you're here.";
        if (m.endsWith('?')) return "That's a great question.";
        if (m.includes('hello') || m.includes('hi')) return 'Hey! Nice to hear from you.';
        return 'I hear you.';
      })();
      const followUp = (() => {
        const m = lower;
        if (m.includes('joke')) return 'Here’s a quick one: Why did the web developer leave the restaurant? Because of the table layout.';
        if (m.includes('how are')) return 'How are you feeling today?';
        if (m.includes('help') || m.includes('advice')) return 'I can help with that. Here’s a quick thought based on what you said.';
        if (m.endsWith('?')) return `Here’s my take: thinking about your question "${message}" — I’d say it depends on context, but a practical next step is to break it into smaller parts and start with the most certain piece.`;
        return `You said: "${message}". Here’s my quick take: that makes sense — consider the simplest next step and we can refine from there.`;
      })();
      text = `${opener} ${followUp}`;
    }

    conversation.messages.push({ role: 'assistant', content: text, createdAt: new Date() });
    await conversation.save();

    res.json({
      conversationId: conversation.id,
      reply: text,
      source,
      // Only present in non-production to aid debugging when Gemini fails
      geminiError,
      messages: conversation.messages,
    });
  } catch (err: any) {
    res.status(500).json({ error: 'Internal server error', details: err?.message ?? String(err) });
  }
}


