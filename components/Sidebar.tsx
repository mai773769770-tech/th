import React, { useState } from 'react';
import { NavItem, SubNavItem } from '../types';

interface SidebarProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, currentView }) => {
  const [frontendOpen, setFrontendOpen] = useState(true);
  const [backendOpen, setBackendOpen] = useState(true);

  // Images from the provided HTML
  const logoUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuCRtTTGP_vx41rZvXr1dIbVx7-ZEYVnns6o2x-VvdPV09IOg0RaeGjKYsrfaH5k9evubWOPdAX2Moo-6EIeq5dcOIGn29jaeCplakCF-xFAki1auRUCSfZWj4sZ0PyvTX5n1UcYJa9KI5SGU8UOFY6stzeCJ4kQm6nzerVq8YC2ZYVE2JtHCLPlaa-l3t4up8cbLFPNi9dp_Of5gzMYCtX4ifsus7O9ArwrhTaWUaaSZtPAcACa1Sqagz-ua-Jf5YoIFYzUwphn-NkA";
  const avatarUrl = "https://lh3.googleusercontent.com/aida-public/AB6AXuCxpGNmZHyt0wV4jjhr81Tdqpo1PaAYzriRDA6wry6DBBUtPeWJOhQTxkWupuHQnaAjvwfS8ABXP4epDP9q6XL66Nme0RXemRCNZhr97QWyxCxxk22ixrHjmQusaVufibSozD-_rK7jA1Ku-_QMbpx4SoaAdWnlh0-D_DqyBGHRoGo_ZNyhHnwgYNjR4XQYbvmkWSeTnh3blgSS4b_PBOhRBQGMMmMuPSWiubm1WUNPIlOEf4-ZH9hZqNdABAunWuwTmxM6y7w1CnWg";

  return (
    <div className="flex h-full font-sans">
      {/* Primary Icon Sidebar */}
      <aside className="w-16 flex-shrink-0 bg-white border-r border-slate-100 flex flex-col items-center py-6 space-y-8 z-20">
        <div className="w-10 h-10 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity">
          <img src={logoUrl} alt="Logo" className="w-8 h-8 rounded-lg" />
        </div>

        <nav className="flex-1 flex flex-col items-center space-y-6">
          <button 
            onClick={() => onNavigate('chat')}
            className={`p-2 rounded-xl transition-colors ${currentView === 'chat' ? 'text-primary bg-blue-50' : 'text-slate-400 hover:text-primary hover:bg-slate-50'}`}
          >
            <span className="material-icons">chat_bubble</span>
          </button>
          <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-colors">
            <span className="material-icons">grid_view</span>
          </button>
          <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-colors">
            <span className="material-icons">dns</span>
          </button>
          <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-colors">
            <span className="material-icons">settings</span>
          </button>
        </nav>

        <div className="mt-auto flex flex-col items-center space-y-4">
          <button className="p-2 text-slate-400 hover:text-primary hover:bg-slate-50 rounded-xl transition-colors">
            <span className="material-icons">help_outline</span>
          </button>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
            <img src={avatarUrl} alt="User" className="w-full h-full object-cover" />
          </div>
        </div>
      </aside>

      {/* Secondary Menu Sidebar */}
      <aside className="w-60 flex-shrink-0 bg-sub-sidebar-bg border-r border-slate-100 flex flex-col hidden md:flex">
        <div className="p-5">
          <div className="flex items-center space-x-2 text-slate-800 font-semibold text-sm mb-6">
            <span className="material-icons text-primary text-xl">headset_mic</span>
            <span className="tracking-tight">Intelligent Service</span>
          </div>

          <div className="space-y-4">
            {/* Front-end Section */}
            <div>
              <button 
                className="w-full flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 hover:text-slate-600"
                onClick={() => setFrontendOpen(!frontendOpen)}
              >
                <span>Front End</span>
                <span className={`material-icons text-[14px] transition-transform duration-200 ${frontendOpen ? 'rotate-0' : '-rotate-90'}`}>expand_more</span>
              </button>
              
              {frontendOpen && (
                <div className="space-y-1">
                  <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-primary text-white text-sm shadow-sm shadow-blue-200">
                    <span className="material-icons text-[18px]">smart_toy</span>
                    <span>AI Assistant</span>
                  </a>
                  <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-200/50 text-sm transition-colors group">
                    <span className="material-icons text-[18px] text-slate-400 group-hover:text-slate-600">forum</span>
                    <span>Chat Control</span>
                  </a>
                </div>
              )}
            </div>

            {/* Back-end Section */}
            <div>
              <button 
                className="w-full flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 hover:text-slate-600"
                onClick={() => setBackendOpen(!backendOpen)}
              >
                <span>Back End</span>
                <span className={`material-icons text-[14px] transition-transform duration-200 ${backendOpen ? 'rotate-0' : '-rotate-90'}`}>expand_more</span>
              </button>
              
              {backendOpen && (
                <div className="space-y-1">
                  <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-200/50 text-sm transition-colors group">
                    <span className="material-icons text-[18px] text-slate-400 group-hover:text-slate-600">analytics</span>
                    <span>Overview</span>
                  </a>
                  <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-200/50 text-sm transition-colors group">
                    <span className="material-icons text-[18px] text-slate-400 group-hover:text-slate-600">menu_book</span>
                    <span>Knowledge Base</span>
                  </a>
                  <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-200/50 text-sm transition-colors group">
                    <span className="material-icons text-[18px] text-slate-400 group-hover:text-slate-600">assignment</span>
                    <span>Work Orders</span>
                  </a>
                  <a href="#" className="flex items-center space-x-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-200/50 text-sm transition-colors group">
                    <span className="material-icons text-[18px] text-slate-400 group-hover:text-slate-600">history</span>
                    <span>History</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-auto p-4 border-t border-slate-100">
          <div className="flex items-center space-x-3 text-slate-500 hover:text-slate-800 cursor-pointer text-sm transition-colors">
            <span className="material-icons text-[20px]">logout</span>
            <span>Sign Out</span>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;