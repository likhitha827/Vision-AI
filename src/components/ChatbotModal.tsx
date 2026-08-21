import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Paperclip, 
  Trash2, 
  Maximize2, 
  Minimize2, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Copy, 
  Check, 
  Image as ImageIcon,
  HelpCircle,
  Code2,
  Terminal,
  Activity,
  Layers
} from 'lucide-react';
import { ChatMessage, ScreenId } from '../types';
import { soundEffects } from '../utils/audioSynth';
import { voiceEngine, VoiceState } from '../utils/voiceEngine';

interface ChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentScreen: ScreenId;
  currentImage?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "Hello! I'm your Multimodal Vision Assistant powered by Gemini 3.7 Flash. I can help explain vision features, analyze custom images, generate WCAG alt-text, or provide API integration code.",
    timestamp: 'Just now',
  },
];

const SUGGESTED_PROMPTS = [
  "How does the scene deconstruction model work?",
  "What is the average inference latency?",
  "How do I integrate this in Python / Node.js?",
  "Explain WCAG AAA compliance scoring",
];

export const ChatbotModal: React.FC<ChatbotModalProps> = ({
  isOpen,
  onClose,
  currentScreen,
  currentImage,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [attachImage, setAttachImage] = useState(false);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [autoVoiceReadout, setAutoVoiceReadout] = useState(false);
  const [voiceState, setVoiceState] = useState<VoiceState>(voiceEngine.getState());

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Subscribe to voice engine
  useEffect(() => {
    const unsub = voiceEngine.subscribe((st) => {
      setVoiceState(st);
      if (st.isListening && st.transcript) {
        setInput(st.transcript);
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const content = textToSend || input;
    if (!content.trim() && !customImage) return;

    soundEffects.playHover();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      imageAttached: customImage || (attachImage ? currentImage : undefined),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    soundEffects.playScan();

    const activeImg = customImage || (attachImage ? currentImage : undefined);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          imageBase64: activeImg,
          currentScreen,
        }),
      });

      const data = await response.json();
      const botReply = data.reply || 'Multimodal tensor processing complete. Let me know what specific details you would like deconstructed.';

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      soundEffects.playSuccess();

      // Voice readout if enabled
      if (autoVoiceReadout) {
        voiceEngine.speak(botReply);
      }
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Multimodal vision assistant active. I can assist with optical scene descriptions, OCR parsing, depth layers, or pricing tiers.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
      setCustomImage(null);
    }
  };

  const handleVoiceToggle = () => {
    if (voiceState.isListening) {
      voiceEngine.stopListening();
      soundEffects.playHover();
      if (input.trim()) {
        handleSendMessage();
      }
    } else {
      soundEffects.playSelect();
      voiceEngine.startListening((text) => {
        setInput(text);
      });
    }
  };

  const handleCopyMessage = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    soundEffects.playHover();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCustomFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target?.result as string;
      if (base64) {
        setCustomImage(base64);
        soundEffects.playHover();
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      className={`fixed z-50 transition-all duration-200 ${
        isMaximized
          ? 'inset-4 md:inset-10'
          : 'bottom-4 right-4 w-[95vw] sm:w-[460px] h-[600px] max-h-[90vh]'
      } rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl flex flex-col overflow-hidden`}
    >
      {/* Top Header */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-white">Vision AI Assistant</span>
              <span className="px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-300 text-[10px] font-mono">
                GEMINI 3.7
              </span>
            </div>
            <span className="text-[10px] text-slate-400 block">
              Active view: {currentScreen}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* TTS Audio Readout toggle */}
          <button
            id="chatbot-tts-toggle"
            onClick={() => {
              setAutoVoiceReadout(!autoVoiceReadout);
              soundEffects.playHover();
              if (autoVoiceReadout) voiceEngine.stopSpeaking();
            }}
            title={autoVoiceReadout ? 'Mute AI Auto Voice' : 'Enable AI Voice Readout'}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              autoVoiceReadout
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {autoVoiceReadout ? <Volume2 className="w-4 h-4 text-blue-400" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Maximize / Restore */}
          <button
            id="chatbot-maximize-toggle"
            onClick={() => {
              setIsMaximized(!isMaximized);
              soundEffects.playHover();
            }}
            className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Close */}
          <button
            id="chatbot-close-btn"
            onClick={() => {
              soundEffects.playHover();
              onClose();
            }}
            className="p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Suggested Quick Prompts Bar */}
      <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {SUGGESTED_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(prompt)}
            className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-300 hover:text-white whitespace-nowrap transition-colors cursor-pointer shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Messages List Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950/40">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
            )}

            <div
              className={`max-w-[82%] rounded-xl p-3.5 space-y-2 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none shadow-sm'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none shadow-sm'
              }`}
            >
              {msg.imageAttached && (
                <div className="rounded-lg overflow-hidden border border-slate-700/60 mb-2 max-h-32">
                  <img
                    src={msg.imageAttached}
                    alt="Attached for inspection"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <p className="font-sans whitespace-pre-wrap">{msg.content}</p>

              <div className="flex items-center justify-between gap-3 text-[10px] text-slate-400 pt-1 border-t border-slate-800/40">
                <span className="font-mono">{msg.timestamp}</span>
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => voiceEngine.speak(msg.content)}
                      title="Speak aloud"
                      className="hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleCopyMessage(msg.content, msg.id)}
                      title="Copy reply"
                      className="hover:text-blue-400 transition-colors cursor-pointer"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 justify-start items-center text-slate-400 text-xs">
            <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:0.4s]" />
              <span className="text-[11px] text-slate-400 ml-1">Analyzing context...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Attachment Preview Bar */}
      {(customImage || (attachImage && currentImage)) && (
        <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-blue-400" />
            <span>Image attached to next prompt</span>
          </div>
          <button
            onClick={() => {
              setCustomImage(null);
              setAttachImage(false);
            }}
            className="text-slate-500 hover:text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Input Form Bar */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 space-y-2">
        <div className="flex items-center gap-2">
          {/* File Upload Hidden Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleCustomFileUpload}
            accept="image/*"
            className="hidden"
          />

          {/* Attach Button */}
          <button
            id="chatbot-attach-btn"
            onClick={() => fileInputRef.current?.click()}
            title="Attach image to ask questions about"
            className={`p-2 rounded-lg border transition-colors cursor-pointer ${
              customImage || attachImage
                ? 'bg-blue-600/20 text-blue-400 border-blue-500/40'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Paperclip className="w-4 h-4" />
          </button>

          {/* Voice Input Mic Button */}
          <button
            id="chatbot-mic-btn"
            onClick={handleVoiceToggle}
            title={voiceState.isListening ? 'Stop voice recording' : 'Speak to Copilot'}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              voiceState.isListening
                ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {voiceState.isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>

          {/* Input field */}
          <input
            id="chatbot-input-field"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder={
              voiceState.isListening
                ? 'Listening to your voice...'
                : 'Ask anything about vision AI, code, or images...'
            }
            className="flex-1 px-3.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 font-sans"
          />

          {/* Send Button */}
          <button
            id="chatbot-send-btn"
            onClick={() => handleSendMessage()}
            disabled={(!input.trim() && !customImage) || loading}
            className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-500 px-1 font-sans">
          <span>Gemini 3.7 Flash Multimodal</span>
          <span>Voice & Vision Supported</span>
        </div>
      </div>
    </div>
  );
};
