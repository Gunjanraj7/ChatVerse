import { Document, Model } from 'mongoose';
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
export declare const Conversation: Model<ConversationDocument>;
//# sourceMappingURL=Message.d.ts.map