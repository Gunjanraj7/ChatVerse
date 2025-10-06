import React from 'react';
import { useNavigate } from 'react-router-dom';
import { characters } from '../data/characters';
import { Star, Users, MessageCircle } from 'lucide-react';

const Homepage: React.FC = () => {
  const navigate = useNavigate();
  const recommendedCharacters = characters.filter(char => char.isRecommended);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-primary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                ChatVerse
              </h1>
            </div>
            <button
              onClick={() => navigate('/onboarding')}
              className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            A Universe of
            <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              {' '}Chats
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Engage in conversations with AI-powered characters. Each character has unique traits, 
            backstories, and personalities, making every chat experience different and immersive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/characters')}
              className="bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 transform hover:scale-105"
            >
              Explore Characters
            </button>
            <button
              onClick={() => navigate('/onboarding')}
              className="border-2 border-primary-500 text-primary-600 hover:bg-primary-50 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </section>

      {/* Recommended Characters */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Recommended Characters
            </h3>
            <p className="text-lg text-gray-600">
              Start chatting with these popular characters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recommendedCharacters.map((character) => (
              <div
                key={character.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-6 cursor-pointer"
                onClick={() => navigate(`/character/${character.id}`)}
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                    {character.avatar}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    {character.name}
                  </h4>
                  <p className="text-gray-600 mb-4">
                    {character.description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center mb-4">
                    {character.personality.slice(0, 2).map((trait, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                  <button className="w-full bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors duration-200">
                    Start Chat
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/characters')}
              className="bg-white border-2 border-primary-500 text-primary-600 hover:bg-primary-50 px-8 py-3 rounded-xl font-semibold transition-all duration-200"
            >
              See All Characters
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose ChatVerse?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Unique Personalities
              </h4>
              <p className="text-gray-600">
                Each character has distinct traits, backstories, and communication styles.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-secondary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Immersive Chats
              </h4>
              <p className="text-gray-600">
                Experience conversations that feel natural and engaging with AI-powered responses.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-primary-600" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                Endless Variety
              </h4>
              <p className="text-gray-600">
                From fantasy wizards to tech experts, find characters that match your interests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-white" />
            </div>
            <h4 className="text-2xl font-bold">ChatVerse</h4>
          </div>
          <p className="text-gray-400">
            A Universe of Chats with Different Characters
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
