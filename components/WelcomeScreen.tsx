import React from 'react';
import { QuickAction } from '../types';

interface WelcomeScreenProps {
  onQuickAction: (prompt: string) => void;
}

const quickActions: QuickAction[] = [
  {
    id: '1',
    icon: 'description',
    title: 'Device Manuals',
    colorClass: 'text-primary',
    bgClass: 'bg-card-blue',
    prompt: 'I need to find the operation manual for the latest power supply unit.',
  },
  {
    id: '2',
    icon: 'report_problem',
    title: 'Troubleshooting',
    colorClass: 'text-blue-400',
    bgClass: 'bg-card-gray',
    prompt: 'Help me troubleshoot a voltage irregularity warning.',
  },
  {
    id: '3',
    icon: 'build',
    title: 'Maintenance',
    colorClass: 'text-blue-400',
    bgClass: 'bg-card-gray',
    prompt: 'What are the standard maintenance procedures for the backup generator?',
  },
  {
    id: '4',
    icon: 'search',
    title: 'Tech Specs',
    colorClass: 'text-blue-400',
    bgClass: 'bg-card-gray',
    prompt: 'Look up the technical specifications for model TH-2024-X.',
  },
];

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onQuickAction }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center w-full px-4 sm:px-8 py-8 animate-fade-in">
      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 mb-6 mx-auto transform transition-transform hover:scale-105">
          <span className="material-icons text-white text-3xl">headset</span>
        </div>
        <h2 className="text-2xl font-semibold text-slate-800 mb-3 tracking-tight">TellHow AI Assistant</h2>
        <p className="text-slate-400 max-w-md mx-auto text-sm leading-relaxed">
          Intelligent power equipment service assistant, providing professional support for operation, troubleshooting, and maintenance.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
        {quickActions.map((action) => (
          <div
            key={action.id}
            onClick={() => onQuickAction(action.prompt)}
            className={`p-5 rounded-xl border border-slate-100 hover:border-blue-200 hover:shadow-md transition-all cursor-pointer flex items-center space-x-4 group ${action.bgClass}`}
          >
            <div className={`w-10 h-10 bg-white rounded-lg flex items-center justify-center ${action.colorClass} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
              <span className="material-icons text-[20px]">{action.icon}</span>
            </div>
            <span className="text-slate-700 font-medium text-sm group-hover:text-primary transition-colors">{action.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WelcomeScreen;