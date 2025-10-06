## Chatverse Backend

Node.js Express backend using TypeScript, Gemini (Google Generative AI), and MongoDB.

### Setup

1. Copy `.env.example` to `.env` and fill values:

```
NODE_ENV=development
PORT=4000
MONGO_URI=mongodb://localhost:27017/chatverse
GEMINI_API_KEY=your_gemini_api_key_here
```

2. Install dependencies:

```
npm install
```

3. Run in development:

```
npm run dev
```

### API

- POST `/api/chat`
  - body: `{ conversationId?: string, userId?: string, message: string }`
  - response: `{ conversationId: string, reply: string, messages: Array }`


