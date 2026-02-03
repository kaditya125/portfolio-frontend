import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles } from 'lucide-react';
import { sendMessageToGemini } from '../services/aiService';
import { ChatMessage } from '../types';
import Typewriter from './Typewriter'; 

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Namaste! I'm Aditya's AI assistant. Ask me anything about his backend skills or projects!", timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sessionId = useRef(`session-${Date.now()}`).current;


  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
  
    const userMessage: ChatMessage = {
      role: 'user',
      text: inputValue.trim(),
      timestamp: new Date()
    };
  
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
  
    try {
      const responseText = await sendMessageToGemini(
        userMessage.text,   // ✅ message first
        sessionId           // ✅ sessionId second
      );
      
  
      const botMessage: ChatMessage = {
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };
  
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: "AI service is temporarily unavailable.",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };
  

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 p-4 bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black rounded-full shadow-lg transition-all transform hover:scale-110 ${isOpen ? 'hidden' : 'flex'}`}
        aria-label="Chat with AI"
      >
        <Sparkles className="w-6 h-6 animate-pulse" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-[90vw] md:w-[380px] h-[500px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-[fadeInUp_0.3s_ease-out]">
          {/* Header */}
          <div className="bg-white dark:bg-gray-900 p-4 flex justify-between items-center border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 text-black dark:text-white">
              <Bot className="w-5 h-5" />
              <span className="font-semibold text-sm">Aditya's Assistant</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
<div className="flex-grow overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-black/50 custom-scrollbar">
  {messages.map((msg, idx) => (
    <div 
      key={idx} 
      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
    >
      <div className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed shadow-sm ${
        msg.role === 'user' 
          ? 'bg-black dark:bg-white text-white dark:text-black rounded-2xl rounded-br-none' 
          : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-bl-none'
      }`}>
        {/* Logic: If it's the model's message AND it's the most recent one, 
          use the Typewriter. Otherwise, show static text.
        */}
        {msg.role === 'model' && idx === messages.length - 1 ? (
          <Typewriter text={msg.text} speed={15} />
        ) : (
          <div className="prose dark:prose-invert max-w-none text-inherit">
             {/* We use a simple div here to keep old messages formatted nicely */}
             <p className="whitespace-pre-wrap">{msg.text}</p>
          </div>
        )}
      </div>
    </div>
  ))}

  {/* Loading/Typing Indicator */}
  {isLoading && (
    <div className="flex justify-start animate-in fade-in duration-200">
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-100"></div>
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </div>
  )}
  <div ref={messagesEndRef} />
</div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="p-3 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
            <div className="flex gap-2 items-center bg-gray-100 dark:bg-gray-800 rounded-full px-2 py-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask something..."
                className="flex-grow bg-transparent text-black dark:text-white px-3 text-sm focus:outline-none placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="p-2 bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 disabled:bg-gray-400 disabled:cursor-not-allowed text-white dark:text-black rounded-full transition-colors flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center mt-1">
                <p className="text-[10px] text-gray-400">Powered by Grok API</p>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default AIChat;