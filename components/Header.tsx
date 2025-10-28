
import React from 'react';
import BotIcon from './icons/BotIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-10">
      <div className="max-w-3xl mx-auto flex items-center space-x-3">
        <div className="p-2 bg-purple-500 rounded-full">
            <BotIcon className="w-6 h-6 text-white"/>
        </div>
        <div>
            <h1 className="text-xl font-bold text-white">Aura</h1>
            <p className="text-sm text-gray-400">Your Emotional Chat Companion</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
