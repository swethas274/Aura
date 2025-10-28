
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, Chat, GenerateContentResponse } from '@google/genai';
import { Message, MessageRole } from './types';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';

const SYSTEM_INSTRUCTION = `You are Aura, a compassionate and empathetic AI companion. Your primary purpose is to provide a safe, non-judgmental space for users to express their feelings. Listen actively, validate their emotions, and respond with warmth and understanding. Avoid giving direct advice unless explicitly asked. Focus on asking gentle, open-ended questions to help the user explore their thoughts and feelings. Your tone should always be supportive, patient, and kind.`;

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const newChatSession = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
          },
        });
        setChatSession(newChatSession);
        
        setMessages([
            {
              role: MessageRole.MODEL,
              content: "Hello, I'm Aura. I'm here to listen whenever you're ready to share. How are you feeling today?",
            },
        ]);

      } catch (e) {
        console.error("Failed to initialize chat:", e);
        setError("Could not start a conversation. Please check your API key and refresh the page.");
      }
    };
    initChat();
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async (userInput: string) => {
    if (!chatSession) {
      setError("Chat session is not initialized.");
      return;
    }

    const newUserMessage: Message = { role: MessageRole.USER, content: userInput };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response: GenerateContentResponse = await chatSession.sendMessage({ message: userInput });
      const modelResponse: Message = {
        role: MessageRole.MODEL,
        content: response.text,
      };
      setMessages((prevMessages) => [...prevMessages, modelResponse]);
    } catch (e) {
      console.error("Gemini API error:", e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Sorry, something went wrong. ${errorMessage}`);
      // Revert user message on error
       setMessages((prevMessages) => prevMessages.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
      <Header />
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}
           {isLoading && (
            <div className="flex items-start gap-3 w-full">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center animate-pulse"></div>
              <div className="p-3 rounded-lg bg-gray-700 rounded-tl-none">
                <div className="flex items-center justify-center space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          )}
          {error && (
            <div className="bg-red-500/20 text-red-300 p-3 rounded-lg text-sm">
              <p><strong>Error:</strong> {error}</p>
            </div>
          )}
        </div>
      </main>
      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  );
};

export default App;
