import React, { useState, useEffect } from 'react';
import { 
  ScreenId, 
  PricingPlan 
} from './types';
import { SCREENS_DATA } from './data/mockData';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/screens/HomeScreen';
import { FeaturesScreen } from './components/screens/FeaturesScreen';
import { StudioScreen } from './components/screens/StudioScreen';
import { PricingScreen } from './components/screens/PricingScreen';
import { AboutScreen } from './components/screens/AboutScreen';
import { DocsScreen } from './components/screens/DocsScreen';
import { CheckoutModal } from './components/CheckoutModal';
import { ChatbotModal } from './components/ChatbotModal';
import { soundEffects } from './utils/audioSynth';
import { 
  Bot, 
  Sparkles, 
  ArrowUpRight, 
  Terminal, 
  ShieldCheck, 
  Globe, 
  Layers, 
  Zap, 
  Eye, 
  CheckCircle2,
  Code2
} from 'lucide-react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isAnnual, setIsAnnual] = useState<boolean>(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState<boolean>(false);
  const [chatbotOpen, setChatbotOpen] = useState<boolean>(false);

  // Keyboard navigation shortcuts (1-6 for screen tabs, C for copilot, Esc to close modals)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.key === '1') {
        setActiveScreen('home');
        soundEffects.playHover();
      } else if (e.key === '2') {
        setActiveScreen('features');
        soundEffects.playHover();
      } else if (e.key === '3') {
        setActiveScreen('studio');
        soundEffects.playHover();
      } else if (e.key === '4') {
        setActiveScreen('pricing');
        soundEffects.playHover();
      } else if (e.key === '5') {
        setActiveScreen('about');
        soundEffects.playHover();
      } else if (e.key === '6') {
        setActiveScreen('docs');
        soundEffects.playHover();
      } else if (e.key.toLowerCase() === 'c') {
        setChatbotOpen((prev) => !prev);
        soundEffects.playSelect();
      } else if (e.key === 'Escape') {
        if (checkoutModalOpen) {
          setCheckoutModalOpen(false);
        } else if (chatbotOpen) {
          setChatbotOpen(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [checkoutModalOpen, chatbotOpen]);

  const handleLaunchStudio = () => {
    setActiveScreen('studio');
    soundEffects.playSelect();
  };

  const handleSelectPlan = (plan: PricingPlan, annual: boolean) => {
    setSelectedPlan(plan);
    setIsAnnual(annual);
    setCheckoutModalOpen(true);
    soundEffects.playSelect();
  };

  // Render currently selected view
  const renderActiveScreenComponent = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen onNavigate={(s) => setActiveScreen(s)} onLaunchStudio={handleLaunchStudio} />;
      case 'features':
        return <FeaturesScreen onLaunchStudio={handleLaunchStudio} />;
      case 'studio':
        return <StudioScreen />;
      case 'pricing':
        return <PricingScreen onSelectPlan={handleSelectPlan} />;
      case 'about':
        return <AboutScreen />;
      case 'docs':
        return <DocsScreen />;
      default:
        return <HomeScreen onNavigate={(s) => setActiveScreen(s)} onLaunchStudio={handleLaunchStudio} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-blue-600/30 selection:text-blue-200 font-sans">
      {/* Top Application Navbar */}
      <Navbar
        activeScreen={activeScreen}
        onSelectScreen={(screen) => setActiveScreen(screen)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onLaunchStudio={handleLaunchStudio}
        onOpenChatbot={() => setChatbotOpen(true)}
      />

      {/* Main View Container */}
      <main className="flex-1 flex flex-col">
        {renderActiveScreenComponent()}
      </main>

      {/* Floating AI Copilot Trigger Button */}
      <button
        id="floating-ai-copilot-btn"
        onClick={() => {
          soundEffects.playSelect();
          setChatbotOpen(!chatbotOpen);
        }}
        title="Open Vision AI Copilot (Press 'C')"
        className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg transition-all flex items-center gap-2 cursor-pointer"
      >
        <Bot className="w-5 h-5" />
        <span className="text-xs font-semibold hidden sm:inline">Vision Copilot</span>
        <span className="px-1.5 py-0.5 rounded bg-blue-700 text-[10px] font-mono text-blue-200 hidden sm:inline">
          C
        </span>
      </button>

      {/* Checkout & Plan Activation Modal */}
      {checkoutModalOpen && (
        <CheckoutModal
          plan={selectedPlan}
          isAnnual={isAnnual}
          onClose={() => setCheckoutModalOpen(false)}
        />
      )}

      {/* Multimodal AI Chatbot Modal */}
      <ChatbotModal
        isOpen={chatbotOpen}
        onClose={() => setChatbotOpen(false)}
        currentScreen={activeScreen}
      />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 py-10 px-4 sm:px-6 lg:px-8 text-xs text-slate-400 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
              V
            </div>
            <span className="font-semibold text-slate-200 text-sm">VisionAI Multimodal</span>
            <span className="text-slate-600">|</span>
            <span>Enterprise Visual Intelligence Platform</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
            <button
              onClick={() => {
                soundEffects.playHover();
                setActiveScreen('docs');
              }}
              className="hover:text-slate-200 cursor-pointer"
            >
              REST APIs
            </button>
            <button
              onClick={() => {
                soundEffects.playHover();
                setActiveScreen('features');
              }}
              className="hover:text-slate-200 cursor-pointer"
            >
              Capabilities
            </button>
            <button
              onClick={() => {
                soundEffects.playHover();
                setActiveScreen('pricing');
              }}
              className="hover:text-slate-200 cursor-pointer"
            >
              Pricing
            </button>
            <button
              onClick={() => {
                soundEffects.playHover();
                setActiveScreen('about');
              }}
              className="hover:text-slate-200 cursor-pointer"
            >
              Security & Privacy
            </button>
          </div>

          <div className="text-slate-500 font-mono text-[11px]">
            © {new Date().getFullYear()} VisionAI Corp. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
