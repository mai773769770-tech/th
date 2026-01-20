import React, { useState, KeyboardEvent } from 'react';

interface InputAreaProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 pb-8 pt-2">
      <div className="relative flex items-center">
        <span className="material-icons absolute left-5 text-slate-400 hover:text-primary cursor-pointer transition-colors">attach_file</span>
        
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          placeholder="Enter your question here, e.g., How to handle power module overheating alarm..."
          className="w-full pl-14 pr-16 py-4 bg-slate-50 border border-slate-200 rounded-full focus:ring-2 focus:ring-primary/10 focus:border-primary/50 text-slate-700 text-sm transition-all outline-none placeholder-slate-400 shadow-sm"
        />
        
        <button 
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className={`absolute right-3 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
            input.trim() && !isLoading
              ? 'bg-primary text-white hover:bg-primary-hover shadow-md' 
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span className="material-icons text-[18px]">send</span>
        </button>
      </div>
      
      <p className="text-[11px] text-slate-400 text-center mt-3 font-light">
        AI generated content for reference only · Please do not upload strictly confidential information
      </p>
    </div>
  );
};

export default InputArea;