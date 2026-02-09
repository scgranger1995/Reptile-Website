
import React, { useState, useRef, useEffect } from 'react';
import { getHusbandryAdvice } from '../services/gemini';
import { Message } from '../types';

export const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your AI Keeper Expert. How can I help you with your reptiles today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await getHusbandryAdvice(input, messages);
    
    setMessages(prev => [...prev, { role: 'model', text: result.text }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="flex flex-col w-[350px] sm:w-[400px] h-[500px] bg-white dark:bg-forest-green rounded-2xl shadow-2xl border border-stone-200 dark:border-white/10 overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-primary flex items-center justify-between text-background-dark">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined font-bold">psychology</span>
              <span className="font-bold">Keeper Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 rounded-full p-1 transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 hide-scroll">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-background-dark rounded-tr-none' 
                    : 'bg-stone-100 dark:bg-white/10 text-slate-800 dark:text-stone-200 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-stone-100 dark:bg-white/10 p-3 rounded-2xl rounded-tl-none flex gap-1">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSend} className="p-4 border-t border-stone-200 dark:border-white/10 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything..."
              className="flex-1 bg-stone-100 dark:bg-white/5 border-none rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary text-slate-900 dark:text-white"
            />
            <button 
              type="submit"
              disabled={isLoading}
              className="bg-primary text-background-dark p-2 rounded-lg hover:bg-green-400 disabled:opacity-50 transition-colors"
            >
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-primary text-background-dark rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all flex items-center justify-center animate-float"
        >
          <span className="material-symbols-outlined text-3xl">chat</span>
        </button>
      )}
    </div>
  );
};
