import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, User } from 'lucide-react';
import { getExplanation } from '../services/geminiService';
import { ChatMessage } from '../types';
import ReactMarkdown from 'react-markdown';

interface GeminiExplainerProps {
  currentModule: string;
  contextData: string;
}

const GeminiExplainer: React.FC<GeminiExplainerProps> = ({ currentModule, contextData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: '안녕하세요! 저는 CS 튜터입니다. 현재 보고 계신 화면에 대해 궁금한 점이 있으신가요?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleAsk = async () => {
    if (isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: `${currentModule}에 대해 설명해줘.` };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const responseText = await getExplanation(currentModule, contextData);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <>
        {/* Mobile/Desktop Toggle Button */}
        <button
            onClick={() => setIsOpen(!isOpen)}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center ${
                isOpen ? 'bg-slate-700 text-slate-300 rotate-90' : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:scale-110 animate-bounce'
            }`}
        >
            {isOpen ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
        </button>

        {/* Panel */}
        <div 
            className={`fixed top-0 right-0 h-full bg-slate-900 border-l border-slate-700 shadow-2xl transform transition-transform duration-300 ease-in-out z-40 w-full sm:w-96 flex flex-col ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
            <div className="p-4 border-b border-slate-700 bg-slate-800 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <Bot className="w-5 h-5 text-indigo-400" />
                    <h2 className="font-bold text-white">AI 튜터</h2>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white sm:hidden">
                    <X className="w-6 h-6" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-slate-900 custom-scrollbar">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div 
                            className={`max-w-[90%] rounded-2xl p-4 text-sm leading-relaxed shadow-md ${
                                msg.role === 'user' 
                                    ? 'bg-indigo-600 text-white rounded-br-none' 
                                    : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
                            }`}
                        >
                           {/* Markdown Styling inside Chat Bubble */}
                           <div className={`
                                prose prose-invert prose-sm max-w-none
                                prose-p:leading-6 prose-p:mb-2 last:prose-p:mb-0
                                prose-headings:font-bold prose-headings:text-white prose-headings:text-sm prose-headings:mb-1 prose-headings:mt-2
                                prose-ul:my-2 prose-ul:pl-4 prose-ul:list-disc
                                prose-li:mb-1 prose-li:marker:text-slate-400
                                prose-strong:text-amber-300 prose-strong:font-semibold
                                prose-code:text-xs prose-code:bg-black/30 prose-code:px-1 prose-code:rounded prose-code:text-pink-300 prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
                                prose-pre:bg-black/40 prose-pre:p-2 prose-pre:rounded-lg prose-pre:my-2
                           `}>
                                <ReactMarkdown>{msg.text}</ReactMarkdown>
                           </div>
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                         <div className="bg-slate-800 p-4 rounded-2xl rounded-bl-none border border-slate-700">
                            <div className="flex space-x-1.5">
                                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-slate-700 bg-slate-800">
                <button
                    onClick={handleAsk}
                    disabled={isLoading}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-600 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-lg shadow-indigo-900/20 active:scale-95"
                >
                    <Sparkles className="w-4 h-4" />
                    <span>현재 화면 설명해줘</span>
                </button>
                <p className="text-[10px] text-slate-500 mt-2 text-center font-mono">
                    Powered by Gemini 3 Flash
                </p>
            </div>
        </div>
    </>
  );
};

export default GeminiExplainer;
