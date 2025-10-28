
import React from 'react';
import { Message, MessageRole } from '../types';
import BotIcon from './icons/BotIcon';
import UserIcon from './icons/UserIcon';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUserModel = message.role === MessageRole.MODEL;

  const wrapperClasses = `flex items-start gap-3 w-full ${!isUserModel ? 'flex-row-reverse' : ''}`;
  const avatarWrapperClasses = `flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isUserModel ? 'bg-purple-500' : 'bg-blue-500'}`;
  const contentWrapperClasses = `p-3 rounded-lg max-w-[80%] ${isUserModel ? 'bg-gray-700 text-gray-200 rounded-tl-none' : 'bg-blue-600 text-white rounded-tr-none'}`;
  
  return (
    <div className={wrapperClasses}>
        <div className={avatarWrapperClasses}>
            {isUserModel ? <BotIcon className="w-5 h-5 text-white" /> : <UserIcon className="w-5 h-5 text-white" />}
        </div>
      <div className={contentWrapperClasses}>
        <p className="text-sm break-words whitespace-pre-wrap">{message.content}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
