
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const FiberAssistant: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "مرحباً بك في برايم فايبر! أنا مساعدك الذكي، موجود هنا لمساعدتك في اختيار أفضل باقة إنترنت تناسب احتياجاتك. اسألني عن أي شيء!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `أنت مساعد مبيعات ودعم ذكي لشركة "برايم فايبر" (Prime Fiber).
        ألوان الشركة: الأزرق الملكي والبرتقالي.
        الخدمات: فايبر منزلي، إنترنت شركات، حلول شبكات.
        الباقات: 300 ميجا (99 شيكل)، 1000 ميجا (129 شيكل)، 2500 ميجا (249 شيكل).
        الأسلوب: عربي، احترافي، مباشر، وودود للغاية.
        سؤال العميل: ${userMsg}`,
      });

      const reply = response.text || "نعتذر، حدث خطأ تقني. يرجى الاتصال بخدمة العملاء مباشرة.";
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "عذراً، لم أستطع الاتصال بالخادم. يرجى المحاولة لاحقاً." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-slate-900 w-full max-w-xl rounded-[2.5rem] border border-white/10 shadow-[0_0_100px_rgba(59,130,246,0.3)] overflow-hidden flex flex-col h-[650px] animate-in slide-in-from-bottom duration-500 text-right">
        {/* Header */}
        <div className="p-8 bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-between flex-row-reverse border-b border-white/10">
          <div className="flex items-center gap-4 flex-row-reverse">
            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
              <Bot className="text-white w-7 h-7" />
            </div>
            <div className="text-right">
              <h3 className="text-white text-xl font-black">مستشار برايم فايبر</h3>
              <p className="text-blue-100 text-sm opacity-80 font-bold">متاح الآن لمساعدتك</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white hover:bg-white/10 p-2 rounded-xl transition-colors">
            <X size={28} />
          </button>
        </div>

        {/* Chat Body */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[85%] p-5 rounded-[1.5rem] text-lg font-medium leading-relaxed ${
                m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tl-none shadow-xl' 
                : 'bg-slate-800 text-slate-200 rounded-tr-none border border-white/5 shadow-lg'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-end">
              <div className="bg-slate-800 p-5 rounded-[1.5rem] flex items-center gap-3 text-slate-400 font-bold">
                <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
                برايم يفكر...
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-white/5 bg-slate-900/80 flex gap-4 flex-row-reverse">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="كيف يمكنني مساعدتك؟"
            className="flex-1 bg-slate-800 border border-white/10 rounded-2xl px-6 py-4 text-white text-lg focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all text-right"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white p-4 rounded-2xl transition-all active:scale-90 shadow-lg shadow-blue-500/20"
          >
            <Send size={24} className="rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FiberAssistant;
