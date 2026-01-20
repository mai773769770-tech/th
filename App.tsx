import React, { useState, useRef } from 'react';
import Sidebar from './components/Sidebar';
import WelcomeScreen from './components/WelcomeScreen';
import ChatArea from './components/ChatArea';
import InputArea from './components/InputArea';
import { Message } from './types';
import { streamChatResponse } from './services/geminiService';

const App: React.FC = () => {
  const [view, setView] = useState('chat');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesRef = useRef<Message[]>([]);

  // Keep ref in sync for the streaming callback closure
  messagesRef.current = messages;

  const handleSendMessage = async (text: string) => {
    // 1. Add User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date(),
    };

    // 2. Add Placeholder Bot Message (Typing state)
    const botMsgId = (Date.now() + 1).toString();
    const botPlaceholder: Message = {
      id: botMsgId,
      role: 'model',
      text: '',
      timestamp: new Date(),
      isTyping: true,
    };

    setMessages(prev => [...prev, userMsg, botPlaceholder]);
    setIsLoading(true);

    // 3. Prepare History for API
    // Convert current messages (excluding the new ones we just added to state blindly)
    // We filter out typing messages or failures if we had them.
    const history = messagesRef.current
        .filter(m => !m.isTyping && m.text)
        .map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
        }));

    let accumulatedText = "";

    // 4. Stream Response
    await streamChatResponse(
      text, 
      history, 
      (chunk) => {
        accumulatedText += chunk;
        
        setMessages(currentMessages => {
          return currentMessages.map(msg => {
            if (msg.id === botMsgId) {
              return {
                ...msg,
                text: accumulatedText,
                isTyping: false
              };
            }
            return msg;
          });
        });
      }
    );

    setIsLoading(false);
  };

  return (
    <div className="flex h-screen bg-white overflow-hidden text-slate-900 font-sans">
      <Sidebar onNavigate={setView} currentView={view} />
      
      <main className="flex-1 flex flex-col items-center justify-between relative bg-white">
        {/* Top Header Actions */}
        <div className="w-full flex justify-end p-6 space-x-2 absolute top-0 z-10 pointer-events-none">
          <div className="pointer-events-auto flex space-x-2">
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
              <span className="material-icons">notifications</span>
            </button>
            <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
              <span className="material-icons">translate</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        {messages.length === 0 ? (
          <WelcomeScreen onQuickAction={handleSendMessage} />
        ) : (
          <ChatArea messages={messages} />
        )}

        {/* Bottom Input */}
        <div className="w-full bg-white/90 backdrop-blur-sm z-10">
            <InputArea onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>

        {/* Floating Action Buttons (Fixed right bottom) */}
        <div className="fixed right-6 bottom-32 flex flex-col space-y-3 z-20">
          <button className="w-10 h-10 bg-white border border-slate-100 shadow-sm hover:shadow-md rounded-lg flex items-center justify-center text-slate-400 hover:text-primary transition-all">
            <span className="material-icons text-[20px]">chat_bubble_outline</span>
          </button>
          <button className="w-10 h-10 bg-white border border-slate-100 shadow-sm hover:shadow-md rounded-lg flex items-center justify-center text-slate-400 hover:text-primary transition-all">
            <span className="material-icons text-[20px]">bug_report</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;