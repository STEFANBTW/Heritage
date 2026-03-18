import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Hammer } from 'lucide-react';

const RotatingChatTrigger = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([]);
  const [input, setInput] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  useEffect(() => {
    const interval = setInterval(() => {
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 5000);
    }, 5 * 60 * 1000); // 5 minutes
    return () => clearInterval(interval);
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user' as const, text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: input,
        config: {
          systemInstruction: "You are Saw-Bot, a helpful assistant for Heritage, a carpentry and architectural design firm. Answer questions about our products, commissions, and history."
        }
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.text || "I'm sorry, I couldn't understand that." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "I'm having trouble connecting right now." }]);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50">
      {/* Auto-popup */}
      <AnimatePresence>
        {showPopup && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-20 right-0 mb-2 bg-white text-black p-3 rounded-lg shadow-xl text-sm"
          >
            Can I help you?
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rotating Trigger */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative h-24 w-24 cursor-pointer animate-[spin_20s_linear_infinite]"
      >
        <svg height="100%" viewBox="0 0 100 100" width="100%">
          <defs>
            <path d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" id="circle"></path>
          </defs>
          <text fill="#EBE6DA" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500" letterSpacing="2">
            <textPath xlinkHref="#circle">
              HERITAGE • ARCHITECTURE • EST. 1924 • 
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Hammer className="text-[#d44211] w-8 h-8" />
        </div>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-28 right-0 w-80 bg-[#1a1a1a] border border-white/10 shadow-2xl rounded-xl overflow-hidden"
          >
            <div className="p-4 bg-[#d44211] text-white font-bold flex justify-between items-center">
                <span>Saw-Bot</span>
                <button onClick={() => setIsOpen(false)}><X size={16}/></button>
            </div>
            <div className="h-64 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`p-2 rounded ${m.role === 'user' ? 'bg-white/10 text-right' : 'bg-white/5'}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-white/10 flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow bg-transparent border-b border-white/10 text-white focus:outline-none"
                placeholder="Ask Saw-Bot..."
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend}><Send size={16}/></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RotatingChatTrigger;
