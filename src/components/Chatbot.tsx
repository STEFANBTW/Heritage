import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, MessageSquare, Hammer } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Greetings. I am Sawyer, the Master Joiner of Heritage. How may I assist you in your architectural journey today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      if (!isOpen) setShowPopup(true);
    }, 5000);

    // Hide popup after 10 seconds
    const hideTimer = setTimeout(() => {
      setShowPopup(false);
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setShowPopup(false);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: messages.concat(userMessage).map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: "You are Sawyer, the Master Joiner and AI assistant for 'Heritage Architecture'. You are sophisticated, knowledgeable about carpentry, furniture design, and architectural history. Your tone is professional, slightly poetic, and helpful. You should guide users through the collection, explain the bespoke process, and share insights about craftsmanship. Keep responses concise but elegant.",
        }
      });

      const aiContent = response.text || "I apologize, but I seem to have lost my train of thought. How else can I help?";
      setMessages(prev => [...prev, { role: 'assistant', content: aiContent }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting to the atelier right now. Please try again shortly." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Trigger Button (The Rotating Seal) */}
      <div 
        className="fixed bottom-8 right-8 z-50 hidden md:block mix-blend-difference cursor-pointer group"
        onClick={() => {
          setIsOpen(true);
          setShowPopup(false);
        }}
      >
        <AnimatePresence>
          {showPopup && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.8 }}
              className="absolute -top-16 right-0 bg-white text-black px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap shadow-xl"
            >
              Need help? Inquire with Sawyer
              <div className="absolute -bottom-1 right-8 w-2 h-2 bg-white rotate-45"></div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative h-24 w-24 animate-[spin_20s_linear_infinite] group-hover:pause">
          <svg height="100%" viewBox="0 0 100 100" width="100%">
            <defs>
              <path d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" id="circle"></path>
            </defs>
            <text fill="#EBE6DA" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500" letterSpacing="2">
              <textPath xlinkHref="#circle">
                HERITAGE • ARCHITECTURE • EST. 1924 • 
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-[#d44211]"
            >
              <Hammer size={24} />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-8 right-8 z-[60] w-[400px] h-[600px] bg-[#141615] border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#0f0f0f]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border border-[#d44211] flex items-center justify-center text-[#d44211]">
                  <Hammer size={20} />
                </div>
                <div>
                  <h3 className="text-white font-serif italic text-lg leading-none">Sawyer</h3>
                  <span className="text-[10px] text-[#A8A6A1] uppercase tracking-widest">Master Joiner</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] p-4 text-sm font-light leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#d44211] text-white' 
                      : 'bg-white/5 text-[#A8A6A1] border border-white/5'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 text-[#A8A6A1] border border-white/5 p-4 flex gap-1">
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-current rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-current rounded-full" />
                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-current rounded-full" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-6 border-t border-white/5 bg-[#0f0f0f]">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Inquire about the atelier..."
                  className="w-full bg-transparent border-b border-white/10 py-2 pr-10 text-sm text-white focus:outline-none focus:border-[#d44211] transition-colors placeholder:text-slate-600"
                />
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[#d44211] hover:text-white transition-colors disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
