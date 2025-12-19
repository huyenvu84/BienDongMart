
import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, User, Bot, Loader2 } from 'lucide-react';
import { getShoppingAdvice } from '../geminiService';
import { Product } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  favorites: string[]; // Thêm prop favorites
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ isOpen, onClose, products, favorites }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Xin chào! Tôi là trợ lý AI của Biển Đồng Mart. Bạn đang cần tìm đặc sản khô biển hay đặc sản đồng ruộng để dùng gia đình hay làm quà biếu?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const response = await getShoppingAdvice(userMsg, products, favorites);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Xin lỗi, tôi đang gặp chút vấn đề về kết nối. Vui lòng thử lại sau." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-[400px] bg-white rounded-3xl shadow-2xl border border-indigo-100 flex flex-col overflow-hidden animate-bounce-in">
      {/* Header */}
      <div className="bg-indigo-600 p-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 fill-indigo-200 text-indigo-200" />
          <h2 className="font-bold">Trợ lý Biển Đồng AI</h2>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-indigo-500 rounded-full transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 h-[400px] overflow-y-auto p-4 bg-slate-50 space-y-4"
      >
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-indigo-600 text-white'}`}>
              {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-none'}`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              <span className="text-sm text-slate-400 italic">Đang suy nghĩ...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-slate-100">
        <div className="flex items-center gap-2 bg-slate-100 rounded-2xl px-4 py-2 border border-slate-200 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
          <input 
            type="text" 
            placeholder="Hỏi về khô mực, cá bổi, tôm khô..."
            className="flex-1 bg-transparent border-none outline-none text-sm py-1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className={`p-2 rounded-xl transition-all ${input.trim() && !loading ? 'bg-indigo-600 text-white' : 'text-slate-300'}`}
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
