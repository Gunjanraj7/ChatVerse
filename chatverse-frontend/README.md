# ChatVerse - A Universe of Chats with Different Characters

ChatVerse is an interactive platform where users can engage in conversations with AI-powered characters. Each character has unique traits, backstories, and personalities, making every chat experience different and immersive.

## Features

### 🏠 Homepage
- Beautiful landing page with character recommendations
- Modern gradient design with Tailwind CSS
- Call-to-action buttons to start the journey

### 👤 User Onboarding
- Optional user registration with name, age, gender, and interests
- Skip option for guest access
- Personalized character recommendations based on user preferences

### 🎭 Character Selection
- Grid view of all available characters
- Search functionality by name, personality, or description
- Category filtering (Fantasy, Technology, Arts, Health, Fitness, Education)
- Character cards with avatars, names, descriptions, and personality traits

### 📋 Character Details
- Detailed character information in a modal-style layout
- Personality traits, background story, hobbies, and chat style
- Related character suggestions
- Start chat and go back options

### 💬 Chatroom Interface
- WhatsApp/Telegram-style messaging interface
- Real-time typing indicators
- AI-powered character responses based on personality
- Message timestamps and read receipts
- Responsive design for all screen sizes

## Characters

The platform includes 8 unique characters:

1. **Luna** 🌙 - Mysterious night owl who loves stargazing
2. **Alex** 🤖 - Friendly AI companion who loves technology
3. **Sage** 🧙‍♂️ - Ancient wizard mentor for life guidance
4. **Zoe** 🎨 - Creative artist who sees beauty in everything
5. **Dr. Sarah** 👩‍⚕️ - Compassionate doctor providing medical advice
6. **Max** 🏃‍♂️ - Energetic fitness coach for motivation
7. **Phoenix** 🔥 - Mythical phoenix representing transformation
8. **Emma** 📚 - Bookworm librarian who loves sharing knowledge

## Technology Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons
- **Create React App** for development setup

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chatverse-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/
│   ├── Homepage.tsx          # Landing page
│   ├── UserOnboarding.tsx    # User registration/onboarding
│   ├── CharacterSelection.tsx # Character grid with search/filters
│   ├── CharacterDetails.tsx  # Detailed character information
│   └── Chatroom.tsx          # Chat interface
├── data/
│   └── characters.ts         # Character data and types
├── App.tsx                   # Main app component with routing
├── index.tsx                 # App entry point
└── index.css                 # Global styles with Tailwind
```

## Features Implementation

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Responsive grid layouts for character cards
- Adaptive navigation and chat interface

### User Experience
- Smooth transitions and hover effects
- Loading states and typing indicators
- Intuitive navigation flow
- Modern UI with gradient backgrounds

### Character AI Simulation
- Dynamic responses based on character personality
- Random response selection for variety
- Typing delay simulation for realistic chat experience
- Character-specific response patterns

## Future Enhancements

- Real AI integration (OpenAI, Claude, etc.)
- User profiles and chat history
- Custom character creation
- Group chats with multiple characters
- Gamification features (points, badges, unlocks)
- Content moderation and safety features
- Voice messages and media sharing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.