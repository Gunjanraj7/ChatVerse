import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: Date;
}

export interface ConversationDocument extends Document {
  userId?: string;
  title?: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

const ChatMessageSchema = new Schema<ChatMessage>(
  {
    role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const ConversationSchema = new Schema<ConversationDocument>(
  {
    userId: { type: String },
    title: { type: String },
    messages: { type: [ChatMessageSchema], default: [] },
  },
  { timestamps: true }
);

export const Conversation: Model<ConversationDocument> =
  mongoose.models.Conversation || mongoose.model<ConversationDocument>('Conversation', ConversationSchema);


