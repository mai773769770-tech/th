import React, { useEffect, useRef } from 'react';
import { Message } from '../types';
import ReactMarkdown from 'react-markdown';

interface ChatAreaProps {
  messages: Message[];
}

const ChatArea: React.FC<ChatAreaProps> = ({ messages }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Avatar URLs
  const botAvatar = "https://lh3.googleusercontent.com/aida-public/AB6AXuCRtTTGP_vx41rZvXr1dIbVx7-ZEYVnns6o2x-VvdPV09IOg0RaeGjKYsrfaH5k9evubWOPdAX2Moo-6EIeq5dcOIGn29jaeCplakCF-xFAki1auRUCSfZWj4sZ0PyvTX5n1UcYJa9KI5SGU8UOFY6stzeCJ4kQm6nzerVq8YC2ZYVE2JtHCLPlaa-l3t4up8cbLFPNi9dp_Of5gzMYCtX4ifsus7O9ArwrhTaWUaaSZtPAcACa1Sqagz-ua-Jf5YoIFYzUwphn-NkA";
  const userAvatar = "https://lh3.googleusercontent.com/aida-public/AB6AXuCxpGNmZHyt0wV4jjhr81Tdqpo1PaAYzriRDA6wry6DBBUtPeWJOhQTxkWupuHQnaAjvwfS8ABXP4epDP9q6XL66Nme0RXemRCNZhr97QWyxCxxk22ixrHjmQusaVufibSozD-_rK7jA1Ku-_QMbpx4SoaAdWnlh0-D_DqyBGHRoGo_ZNyhHnwgYNjR4XQYbvmkWSeTnh3blgSS4b_PBOhRBQGMMmMuPSWiubm1WUNPIlOEf4-ZH9hZqNdABAunWuwTmxM6y7w1CnWg";

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar p-4 sm:p-8" ref={scrollRef}>
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-4 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}
          >
            <div className={`w-8 h-8 rounded-full flex-shrink-0 overflow-hidden border ${msg.role === 'user' ? 'border-slate-200' : 'border-transparent'}`}>
              <img 
                src={msg.role === 'user' ? userAvatar : botAvatar} 
                alt={msg.role} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div 
                className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white border border-slate-100 text-slate-700 rounded-tl-none'
                }`}
              >
                {msg.isTyping ? (
                   <div className="flex space-x-1 h-5 items-center px-1">
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot"></div>
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot"></div>
                     <div className="w-1.5 h-1.5 bg-slate-400 rounded-full typing-dot"></div>
                   </div>
                ) : (
                  <div className="prose prose-sm max-w-none prose-p:my-1 prose-pre:bg-slate-800 prose-pre:text-slate-100 prose-a:text-blue-500">
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-slate-300 mt-1 px-1">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatArea;