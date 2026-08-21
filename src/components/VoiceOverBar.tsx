import React, { useState, useEffect } from 'react';
import { 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  Sparkles, 
  Eye, 
  Headphones, 
  HelpCircle, 
  Square, 
  Gauge, 
  SunMedium, 
  Type, 
  X, 
  ChevronRight, 
  Check, 
  Command,
  Radio,
  Sliders
} from 'lucide-react';
import { ScreenId } from '../types';
import { voiceEngine, VoiceState } from '../utils/voiceEngine';
import { soundEffects } from '../utils/audioSynth';
import { SCREEN_NARRATIONS } from '../data/screenNarrations';

interface VoiceOverBarProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenCopilot: () => void;
}

export const VoiceOverBar: React.FC<VoiceOverBarProps> = ({
  currentScreen,
  onNavigate,
  onOpenCopilot,
}) => {
  const [voiceState, setVoiceState] = useState<VoiceState>(voiceEngine.getState());
  const [helpOpen, setHelpOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const unsub = voiceEngine.subscribe((st) => setVoiceState(st));
    return unsub;
  }, []);

  // Voice Command Listener & Parser
  useEffect(() => {
    const unregister = voiceEngine.registerCommandHandler((command) => {
      soundEffects.playSelect();

      // Navigation voice commands
      if (command.includes('studio') || command.includes('interactive') || command.includes('canvas')) {
        onNavigate('studio');
        voiceEngine.speak('Navigating to Vision Studio. Visual perception stage ready.');
        return true;
      }
      if (command.includes('home') || command.includes('main') || command.includes('overview')) {
        onNavigate('home');
        voiceEngine.speak('Navigating to Home screen.');
        return true;
      }
      if (command.includes('feature') || command.includes('capability') || command.includes('matrix')) {
        onNavigate('features');
        voiceEngine.speak('Navigating to Features capability matrix.');
        return true;
      }
      if (command.includes('pricing') || command.includes('plan') || command.includes('cost') || command.includes('subscription')) {
        onNavigate('pricing');
        voiceEngine.speak('Navigating to Pricing plans.');
        return true;
      }
      if (command.includes('doc') || command.includes('api') || command.includes('endpoint')) {
        onNavigate('docs');
        voiceEngine.speak('Navigating to API Documentation.');
        return true;
      }
      if (command.includes('about') || command.includes('team') || command.includes('security')) {
        onNavigate('about');
        voiceEngine.speak('Navigating to About Vision AI.');
        return true;
      }

      // Copilot commands
      if (command.includes('copilot') || command.includes('assistant') || command.includes('chat') || command.includes('aura')) {
        onOpenCopilot();
        voiceEngine.speak('Opening AI Vision Copilot. Press Escape or say close to exit.');
        return true;
      }

      // Screen Reading commands
      if (command.includes('read page') || command.includes('read screen') || command.includes('describe screen') || command.includes('narrate') || command.includes('summary')) {
        handleReadScreen();
        return true;
      }

      // Stop speech
      if (command.includes('stop') || command.includes('silence') || command.includes('quiet') || command.includes('pause')) {
        voiceEngine.stopSpeaking();
        return true;
      }

      // Accessibility voice commands
      if (command.includes('contrast') || command.includes('dark') || command.includes('light')) {
        voiceEngine.toggleHighContrast();
        return true;
      }

      if (command.includes('large text') || command.includes('font') || command.includes('zoom')) {
        voiceEngine.toggleLargeText();
        return true;
      }

      if (command.includes('faster') || command.includes('speed up')) {
        voiceEngine.increaseRate();
        return true;
      }

      if (command.includes('slower') || command.includes('slow down')) {
        voiceEngine.decreaseRate();
        return true;
      }

      if (command.includes('help') || command.includes('what can i say') || command.includes('commands')) {
        setHelpOpen(true);
        voiceEngine.speak('Opening Voice Commands guide. You can say Go to Studio, Go to Home, Read Page, Describe Image, Open Copilot, or High Contrast.');
        return true;
      }

      return false;
    });

    return unregister;
  }, [currentScreen, onNavigate, onOpenCopilot]);

  // Read current screen overview
  const handleReadScreen = () => {
    const narration = SCREEN_NARRATIONS[currentScreen];
    if (!narration) return;

    soundEffects.playSelect();
    const fullText = `${narration.title}. ${narration.summary} Key sections include: ${narration.keySections.join(' ')} ${narration.interactiveHints}`;
    voiceEngine.speak(fullText);
  };

  const handleToggleVoiceOver = () => {
    soundEffects.playSelect();
    voiceEngine.toggleVoiceOver();
  };

  const handleToggleMic = () => {
    soundEffects.playSelect();
    voiceEngine.toggleVoiceListening();
  };

  const handleStopSpeech = () => {
    soundEffects.playHover();
    voiceEngine.stopSpeaking();
  };

  return (
    <>
      {/* Top Accessible Voice-Over Bar */}
      <div 
        id="accessible-voice-over-bar"
        role="region"
        aria-label="Voice Navigation and Assistive Screen Reader Bar"
        className={`w-full border-b transition-colors z-30 ${
          voiceState.highContrast
            ? 'bg-black border-yellow-400 text-yellow-300'
            : 'bg-slate-900/95 border-blue-900/40 text-slate-200 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Left: Voice Status & Mode Indicator */}
          <div className="flex items-center gap-2.5">
            <button
              id="voiceover-main-toggle-btn"
              onClick={handleToggleVoiceOver}
              title={voiceState.voiceOverEnabled ? "Disable Voice Over (Press V)" : "Enable Voice Over (Press V)"}
              data-voice-description={voiceState.voiceOverEnabled ? "Voice Over is currently active. Press Enter or key V to disable." : "Voice Over is currently disabled. Press Enter or key V to enable spoken navigation guidance."}
              className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-2 transition-all cursor-pointer border ${
                voiceState.voiceOverEnabled
                  ? voiceState.highContrast 
                    ? 'bg-yellow-400 text-black border-yellow-300 shadow-sm'
                    : 'bg-blue-600 hover:bg-blue-500 text-white border-blue-500 shadow-sm'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Voice Over: {voiceState.voiceOverEnabled ? 'ON' : 'OFF'}</span>
              <kbd className="text-[10px] font-mono opacity-80 px-1 py-0.2 rounded bg-black/20">V</kbd>
            </button>

            {/* Read Current Screen Button */}
            <button
              id="voiceover-read-screen-btn"
              onClick={handleReadScreen}
              title="Read entire screen summary aloud (Press R)"
              data-voice-description="Read Current Screen Aloud button. Press Enter or key R to hear an audio description of this page."
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Narrate Page</span>
              <kbd className="text-[10px] font-mono text-slate-400 px-1 py-0.2 rounded bg-slate-900">R</kbd>
            </button>

            {/* Stop Speech Button (Visible when speaking) */}
            {voiceState.isSpeaking && (
              <button
                id="voiceover-stop-speech-btn"
                onClick={handleStopSpeech}
                title="Stop current speech (Press Escape)"
                data-voice-description="Stop speech button. Press Enter to silence."
                className="px-2.5 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 flex items-center gap-1.5 transition-colors cursor-pointer animate-pulse"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Silence</span>
              </button>
            )}
          </div>

          {/* Center: Live Voice Command Transcript / State */}
          <div className="flex items-center gap-2 flex-1 max-w-md justify-center">
            {voiceState.isListening ? (
              <div 
                className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-[11px] animate-pulse w-full max-w-sm justify-center"
                role="status"
              >
                <Radio className="w-3.5 h-3.5 text-blue-400 animate-spin" />
                <span className="font-medium truncate">
                  {voiceState.transcript ? `"${voiceState.transcript}"` : 'Listening for voice commands...'}
                </span>
              </div>
            ) : voiceState.commandFeedback ? (
              <div className="text-[11px] text-green-400 font-medium px-2 py-0.5 rounded bg-green-950/40 border border-green-800/60 truncate">
                ✓ {voiceState.commandFeedback}
              </div>
            ) : (
              <div className="hidden lg:flex items-center gap-2 text-slate-400 text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>Voice Nav: Say <strong>"Go to Studio"</strong>, <strong>"Read Page"</strong>, or <strong>"Help"</strong></span>
              </div>
            )}
          </div>

          {/* Right: Accessibility Controls & Help */}
          <div className="flex items-center gap-2">
            {/* Voice Command Mic Toggle */}
            <button
              id="voiceover-mic-toggle-btn"
              onClick={handleToggleMic}
              title={voiceState.isListening ? "Turn off voice command listening (Key: M)" : "Turn on voice command listening (Key: M)"}
              data-voice-description={voiceState.isListening ? "Microphone listening is active. Press Enter or key M to stop listening." : "Voice command microphone. Press Enter or key M to speak navigation commands like Go to Studio or Describe Page."}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer border ${
                voiceState.isListening
                  ? 'bg-red-600 text-white border-red-500 shadow-md animate-pulse'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              {voiceState.isListening ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5 text-slate-400" />}
              <span className="hidden sm:inline text-xs">{voiceState.isListening ? 'Listening...' : 'Voice Mic'}</span>
              <kbd className="text-[10px] font-mono opacity-80 px-1 py-0.2 rounded bg-black/20 hidden sm:inline">M</kbd>
            </button>

            {/* High Contrast Toggle */}
            <button
              id="voiceover-contrast-toggle-btn"
              onClick={() => voiceEngine.toggleHighContrast()}
              title="Toggle High-Contrast AAA Mode (Key: A)"
              data-voice-description="High contrast accessibility display toggle. Press Enter or key A to switch between dark studio theme and ultra high contrast theme."
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                voiceState.highContrast
                  ? 'bg-yellow-400 text-black border-yellow-300'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              <SunMedium className="w-3.5 h-3.5" />
            </button>

            {/* Large Text Toggle */}
            <button
              id="voiceover-large-text-btn"
              onClick={() => voiceEngine.toggleLargeText()}
              title="Toggle Large Typography (Key: L)"
              data-voice-description="Large text mode toggle. Press Enter or key L to increase body text size."
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                voiceState.largeText
                  ? 'bg-blue-600 text-white border-blue-500'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
            </button>

            {/* Speech Settings (Rate) */}
            <button
              id="voiceover-settings-btn"
              onClick={() => setSettingsOpen(!settingsOpen)}
              title="Voice Over Speech Speed Settings"
              data-voice-description="Voice settings menu. Adjust speech rate and voice pitch."
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer"
            >
              <Sliders className="w-3.5 h-3.5" />
            </button>

            {/* Voice Navigation Help */}
            <button
              id="voiceover-help-btn"
              onClick={() => {
                soundEffects.playSelect();
                setHelpOpen(true);
                voiceEngine.speak('Voice navigation help guide. Review spoken voice commands and keyboard shortcuts.');
              }}
              title="Voice Commands & Screen Reader Guide (Key: H)"
              data-voice-description="Voice navigation help and command list. Press Enter or key H for full voice commands guide."
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 border border-slate-700 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Voice Speed Settings Popup Drawer */}
      {settingsOpen && (
        <div 
          className="fixed top-14 right-4 z-50 p-4 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl text-slate-100 w-72 space-y-3"
          role="dialog"
          aria-label="Voice Over Speech Settings"
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="font-semibold text-xs text-white flex items-center gap-2">
              <Gauge className="w-4 h-4 text-blue-400" />
              Speech Rate Speed
            </span>
            <button 
              onClick={() => setSettingsOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-400">
              <span>Speech Speed:</span>
              <span className="font-mono text-blue-400 font-bold">{voiceState.speechRate}x</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[0.8, 1.0, 1.2, 1.5].map((rate) => (
                <button
                  key={rate}
                  onClick={() => {
                    voiceEngine.setRate(rate);
                    voiceEngine.speak(`Speech speed set to ${rate} times normal`);
                  }}
                  className={`py-1 rounded text-xs font-mono transition-colors ${
                    voiceState.speechRate === rate
                      ? 'bg-blue-600 text-white font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Voice Commands & Accessibility Help Modal */}
      {helpOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Voice Navigation and Accessibility Commands Help"
        >
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 text-slate-100 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Voice Navigation & Accessibility Guide</h2>
                  <p className="text-xs text-slate-400">Complete guide to speech overs, voice commands, and tactile navigation</p>
                </div>
              </div>
              <button
                onClick={() => setHelpOpen(false)}
                className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Spoken Voice Commands Table */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                <Mic className="w-4 h-4" /> Spoken Voice Commands (Say Aloud)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="font-semibold text-white">"Go to Studio" / "Open Studio"</div>
                  <div className="text-slate-400">Navigates directly to the interactive perception studio.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="font-semibold text-white">"Read Page" / "Describe Screen"</div>
                  <div className="text-slate-400">Speaks a complete structured audio overview of the active view.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="font-semibold text-white">"Go to Features" / "Pricing" / "Docs"</div>
                  <div className="text-slate-400">Jumps immediately to the corresponding section.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="font-semibold text-white">"Open Copilot" / "Ask Assistant"</div>
                  <div className="text-slate-400">Launches the Multimodal AI Copilot dialogue.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="font-semibold text-white">"High Contrast" / "Toggle Contrast"</div>
                  <div className="text-slate-400">Toggles the WCAG AAA ultra-contrast color palette.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="font-semibold text-white">"Stop" / "Silence" / "Faster" / "Slower"</div>
                  <div className="text-slate-400">Controls speech playback, pause, and rate immediately.</div>
                </div>
              </div>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="space-y-3 border-t border-slate-800 pt-4">
              <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-2">
                <Command className="w-4 h-4" /> Keyboard Shortcuts
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Voice Over</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">V</kbd>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Voice Mic</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">M</kbd>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Read Page</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">R</kbd>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">AI Copilot</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">C</kbd>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">High Contrast</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">A</kbd>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Screens 1-6</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">1 - 6</kbd>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Help Guide</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">H</kbd>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between">
                  <span className="text-slate-300">Silence / Close</span>
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-blue-300 font-bold">Esc</kbd>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setHelpOpen(false)}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
              >
                Close & Return
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
