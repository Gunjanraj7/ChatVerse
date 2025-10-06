"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postChat = postChat;
const zod_1 = require("zod");
const env_1 = require("../config/env");
const Message_1 = require("../models/Message");
const generative_ai_1 = require("@google/generative-ai");
const chatBodySchema = zod_1.z.object({
    conversationId: zod_1.z.string().optional(),
    userId: zod_1.z.string().optional(),
    message: zod_1.z.string().min(1),
});
const genAI = new generative_ai_1.GoogleGenerativeAI(env_1.env.geminiApiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
async function postChat(req, res) {
    try {
        const parse = chatBodySchema.safeParse(req.body);
        if (!parse.success) {
            res.status(400).json({ error: 'Invalid request body', issues: parse.error.flatten() });
            return;
        }
        const { conversationId, userId, message } = parse.data;
        let conversation = conversationId
            ? await Message_1.Conversation.findById(conversationId)
            : null;
        if (!conversation) {
            conversation = await Message_1.Conversation.create({ userId, messages: [] });
        }
        conversation.messages.push({ role: 'user', content: message, createdAt: new Date() });
        const prompt = conversation.messages
            .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
            .join('\n');
        const aiResponse = await model.generateContent(prompt);
        const text = aiResponse.response.text();
        conversation.messages.push({ role: 'assistant', content: text, createdAt: new Date() });
        await conversation.save();
        res.json({
            conversationId: conversation.id,
            reply: text,
            messages: conversation.messages,
        });
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error', details: err?.message ?? String(err) });
    }
}
//# sourceMappingURL=chatController.js.map