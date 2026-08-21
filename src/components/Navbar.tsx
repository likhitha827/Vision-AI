import React from 'react';
import { 
  Eye, 
  Sparkles, 
  Layers, 
  CreditCard, 
  Users, 
  Terminal, 
  Volume2, 
  VolumeX, 
  ArrowRight,
  Bot
} from 'lucide-react';
import { ScreenId } from '../types';
import { SCREENS_DATA } from '../data/mockData';
import { soundEffects } from '../utils/audioSynth';

interface NavbarProps {
  activeScreen: ScreenId;
  onSelectScreen: (screen: ScreenId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onLaunchStudio: () => void;
  onOpenChatbot: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeScreen,
  onSelectScreen,
  soundEnabled,
  onToggleSound,
  onLaunchStudio,
  onOpenChatbot,
}) => {
  const getIcon = (id: ScreenId) => {
    switch (id) {
      case 'home':
        return <Eye className="w-3.5 h-3.5" />;
      case 'studio':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'features':
        return <Layers className="w-3.5 h-3.5" />;
      case 'pricing':
        return <CreditCard className="w-3.5 h-3.5" />;
      case 'docs':
        return <Terminal className="w-3.5 h-3.5" />;
      case 'about':
        return <Users className="w-3.5 h-3.5" />;
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090D16]/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          id="nav-brand-logo"
          onClick={() => {
            soundEffects.playSelect();
            onSelectScreen('home');
          }}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-[1px] shadow-sm group-hover:scale-105 transition-transform flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center text-blue-400">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-tight text-white font-sans">
                Vision<span className="text-blue-400">AI</span>
              </span>
              <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-mono border border-blue-500/20">
                v4.2
              </span>
            </div>
            <span className="text-[10px] text-slate-400">
              Enterprise Vision Perception
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-900/80 border border-slate-800">
          {SCREENS_DATA.map((screen) => {
            const isActive = activeScreen === screen.id;
            return (
              <button
                key={screen.id}
                id={`nav-screen-${screen.id}`}
                onClick={() => {
                  soundEffects.playHover();
                  onSelectScreen(screen.id);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {getIcon(screen.id)}
                <span>{screen.shortName}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Tools & Actions */}
        <div className="flex items-center gap-2.5">
          {/* AI Copilot shortcut button */}
          <button
            id="nav-btn-copilot"
            onClick={() => {
              soundEffects.playSelect();
              onOpenChatbot();
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-medium transition-colors cursor-pointer"
            title="Ask AURA AI Copilot (Key: C)"
          >
            <Bot className="w-3.5 h-3.5 text-blue-400" />
            <span>AI Copilot</span>
            <kbd className="text-[10px] font-mono bg-slate-950 px-1 py-0.5 rounded border border-slate-700 text-slate-400">C</kbd>
          </button>

          {/* Sound Toggle */}
          <button
            id="nav-toggle-sound"
            onClick={() => {
              onToggleSound();
              soundEffects.setEnabled(!soundEnabled);
            }}
            title={soundEnabled ? 'Mute Interface Sounds' : 'Enable Interface Sounds'}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-blue-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Primary Studio Action */}
          <button
            id="nav-cta-launch-studio"
            onClick={() => {
              soundEffects.playSelect();
              onLaunchStudio();
            }}
            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio</span>
            <ArrowRight className="w-3 h-3 hidden sm:inline" />
          </button>
        </div>
      </div>

      {/* Mobile Horizontal Tab Navigation */}
      <div className="flex md:hidden overflow-x-auto gap-1.5 px-4 py-2 border-t border-slate-800/80 bg-slate-950/80">
        {SCREENS_DATA.map((screen) => {
          const isActive = activeScreen === screen.id;
          return (
            <button
              key={screen.id}
              id={`mobile-nav-${screen.id}`}
              onClick={() => {
                soundEffects.playHover();
                onSelectScreen(screen.id);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium shrink-0 transition-colors flex items-center gap-1.5 ${
                isActive
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-slate-900 text-slate-400 border border-slate-800'
              }`}
            >
              {getIcon(screen.id)}
              <span>{screen.shortName}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
