import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { characters } from '../data/characters';
import { ArrowLeft, MessageCircle, Star, Heart, Users, BookOpen } from 'lucide-react';

const CharacterDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const character = characters.find(char => char.id === id);

  if (!character) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Character not found</h1>
          <button
            onClick={() => navigate('/characters')}
            className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-lg transition-colors duration-200"
          >
            Back to Characters
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-primary-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/characters')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">Character Details</h1>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Character Header */}
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 p-8 text-white">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
              {/* Avatar */}
              <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center text-6xl">
                {character.avatar}
              </div>
              
              {/* Character Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start space-x-2 mb-2">
                  <h2 className="text-4xl font-bold">{character.name}</h2>
                  {character.isRecommended && (
                    <Star className="w-8 h-8 text-yellow-300" />
                  )}
                </div>
                <p className="text-xl text-white/90 mb-4">{character.description}</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {character.category}
                  </span>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
                    {character.chatStyle}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Character Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                {/* Personality Traits */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <Heart className="w-5 h-5 text-red-500 mr-2" />
                    Personality Traits
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {character.personality.map((trait, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-primary-100 text-primary-700 rounded-lg font-medium"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hobbies & Interests */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <BookOpen className="w-5 h-5 text-blue-500 mr-2" />
                    Hobbies & Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {character.hobbies.map((hobby, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-secondary-100 text-secondary-700 rounded-lg font-medium"
                      >
                        {hobby}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Background Story */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <Users className="w-5 h-5 text-green-500 mr-2" />
                    Background Story
                  </h3>
                  <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
                    {character.background}
                  </p>
                </div>

                {/* Chat Style */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Chat Style
                  </h3>
                  <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-4 rounded-lg">
                    <p className="text-gray-700 font-medium">
                      {character.chatStyle}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      This character will respond in a {character.chatStyle.toLowerCase()} manner, 
                      staying true to their personality and background.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate(`/chat/${character.id}`)}
                  className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white py-4 px-8 rounded-xl text-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
                >
                  <MessageCircle className="w-6 h-6 mr-2" />
                  Start Chat
                </button>
                <button
                  onClick={() => navigate('/characters')}
                  className="flex-1 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 py-4 px-8 rounded-xl text-lg font-semibold transition-all duration-200 flex items-center justify-center"
                >
                  <ArrowLeft className="w-6 h-6 mr-2" />
                  Go Back
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Characters */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            You might also like
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {characters
              .filter(char => char.id !== character.id && char.category === character.category)
              .slice(0, 3)
              .map((suggestedChar) => (
                <div
                  key={suggestedChar.id}
                  className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-6 cursor-pointer"
                  onClick={() => navigate(`/character/${suggestedChar.id}`)}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-100 to-secondary-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                      {suggestedChar.avatar}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {suggestedChar.name}
                    </h4>
                    <p className="text-gray-600 text-sm mb-4">
                      {suggestedChar.description}
                    </p>
                    <button className="w-full bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors duration-200 text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterDetails;
