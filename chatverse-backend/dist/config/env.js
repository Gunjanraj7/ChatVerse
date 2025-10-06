"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
exports.assertEnv = assertEnv;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.env = {
    nodeEnv: process.env.NODE_ENV ?? 'development',
    port: parseInt(process.env.PORT ?? '4000', 10),
    mongoUri: process.env.MONGO_URI ?? '',
    geminiApiKey: process.env.GEMINI_API_KEY ?? '',
};
function assertEnv() {
    const missing = [];
    if (!exports.env.mongoUri)
        missing.push('MONGO_URI');
    if (!exports.env.geminiApiKey)
        missing.push('GEMINI_API_KEY');
    if (missing.length > 0) {
        // Fail fast with clear message
        throw new Error(`Missing required env vars: ${missing.join(', ')}`);
    }
}
//# sourceMappingURL=env.js.map