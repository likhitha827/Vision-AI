// Voice Engine: Web Speech Synthesis (TTS) & Web Speech Recognition (STT)
// Designed for visually impaired assistive navigation, voice overs, and voice commands.

export interface VoiceState {
  isSpeaking: boolean;
  isListening: boolean;
  transcript: string;
  commandFeedback: string | null;
  voiceOverEnabled: boolean;
  highContrast: boolean;
  largeText: boolean;
  speechRate: number;
  speechPitch: number;
  error: string | null;
  supported: {
    synthesis: boolean;
    recognition: boolean;
  };
}

export type VoiceCommandHandler = (command: string, args?: string) => boolean | void;

type SpeechListener = (state: VoiceState) => void;

class VoiceEngineService {
  private synthesis: SpeechSynthesis | null = null;
  private recognition: any = null;
  private isSpeaking = false;
  private isListening = false;
  private transcript = '';
  private commandFeedback: string | null = null;
  private voiceOverEnabled = true; // Enabled by default for visually impaired accessibility
  private highContrast = false;
  private largeText = false;
  private speechRate = 1.0;
  private speechPitch = 1.0;
  private error: string | null = null;
  private listeners: SpeechListener[] = [];
  private selectedVoice: SpeechSynthesisVoice | null = null;
  private commandHandlers: VoiceCommandHandler[] = [];
  private recognitionRestartTimeout: any = null;
  private lastAnnouncedText = '';
  private isManualListening = false;

  private customTranscriptCallback: ((text: string) => void) | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      // Load saved preferences
      try {
        const savedVo = localStorage.getItem('visionai_voiceover');
        if (savedVo !== null) {
          this.voiceOverEnabled = savedVo === 'true';
        }
        const savedHc = localStorage.getItem('visionai_highcontrast');
        if (savedHc !== null) {
          this.highContrast = savedHc === 'true';
        }
        const savedLt = localStorage.getItem('visionai_largetext');
        if (savedLt !== null) {
          this.largeText = savedLt === 'true';
        }
        const savedRate = localStorage.getItem('visionai_speechrate');
        if (savedRate !== null) {
          this.speechRate = parseFloat(savedRate) || 1.0;
        }
      } catch (e) {
        // ignore
      }

      if ('speechSynthesis' in window) {
        this.synthesis = window.speechSynthesis;
        this.initVoices();
      }

      // Initialize Web Speech Recognition
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.lang = 'en-US';

        this.recognition.onstart = () => {
          this.isListening = true;
          this.error = null;
          this.notify();
        };

        this.recognition.onresult = (event: any) => {
          let currentTranscript = '';
          let isFinal = false;

          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              isFinal = true;
            }
          }

          this.transcript = currentTranscript;
          this.notify();

          if (this.customTranscriptCallback) {
            this.customTranscriptCallback(currentTranscript);
          }

          if (isFinal || currentTranscript.length > 3) {
            this.evaluateCommand(currentTranscript);
          }
        };

        this.recognition.onerror = (event: any) => {
          if (event.error !== 'no-speech') {
            console.warn('Speech recognition status:', event.error);
          }
          if (event.error === 'not-allowed') {
            this.error = 'Microphone access denied. Please grant microphone permission for voice navigation.';
            this.isListening = false;
            this.isManualListening = false;
          }
          this.notify();
        };

        this.recognition.onend = () => {
          this.isListening = false;
          this.notify();

          // If manual listening was active, auto-restart to maintain voice control
          if (this.isManualListening) {
            clearTimeout(this.recognitionRestartTimeout);
            this.recognitionRestartTimeout = setTimeout(() => {
              if (this.isManualListening) {
                try {
                  this.recognition.start();
                } catch (e) {
                  // ignore
                }
              }
            }, 300);
          }
        };
      }

      // Setup global focus-announcement listener for accessibility
      this.initFocusAnnouncer();
    }
  }

  private initVoices() {
    if (!this.synthesis) return;
    const updateVoices = () => {
      const voices = this.synthesis?.getVoices() || [];
      // Prefer modern natural English voices for high intelligibility
      const preferred = voices.find(
        (v) =>
          (v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('Karen') || v.name.includes('Siri')))
      );
      this.selectedVoice = preferred || voices.find((v) => v.lang.startsWith('en')) || voices[0] || null;
    };

    updateVoices();
    if (this.synthesis.onvoiceschanged !== undefined) {
      this.synthesis.onvoiceschanged = updateVoices;
    }
  }

  // Global focus listener: speaks elements when tab-navigated if voiceover is enabled
  private initFocusAnnouncer() {
    if (typeof window === 'undefined') return;

    let debounceTimer: any = null;

    window.addEventListener(
      'focusin',
      (e: FocusEvent) => {
        if (!this.voiceOverEnabled) return;
        const target = e.target as HTMLElement;
        if (!target) return;

        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          const voiceDesc =
            target.getAttribute('data-voice-description') ||
            target.getAttribute('aria-label') ||
            target.getAttribute('title') ||
            (target.tagName === 'BUTTON' || target.tagName === 'A' ? target.innerText : null);

          if (voiceDesc && voiceDesc.trim() && voiceDesc !== this.lastAnnouncedText) {
            this.speak(voiceDesc.trim(), undefined, true);
          }
        }, 150);
      },
      true
    );
  }

  public registerCommandHandler(handler: VoiceCommandHandler): () => void {
    this.commandHandlers.push(handler);
    return () => {
      this.commandHandlers = this.commandHandlers.filter((h) => h !== handler);
    };
  }

  private evaluateCommand(phrase: string) {
    const clean = phrase.toLowerCase().trim();
    if (!clean) return;

    for (const handler of this.commandHandlers) {
      const handled = handler(clean);
      if (handled) {
        this.commandFeedback = `Command executed: "${clean}"`;
        this.notify();
        setTimeout(() => {
          this.commandFeedback = null;
          this.notify();
        }, 3500);
        break;
      }
    }
  }

  public subscribe(listener: SpeechListener): () => void {
    this.listeners.push(listener);
    listener(this.getState());
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify() {
    const state = this.getState();
    this.listeners.forEach((l) => l(state));
  }

  public getState(): VoiceState {
    return {
      isSpeaking: this.isSpeaking,
      isListening: this.isListening,
      transcript: this.transcript,
      commandFeedback: this.commandFeedback,
      voiceOverEnabled: this.voiceOverEnabled,
      highContrast: this.highContrast,
      largeText: this.largeText,
      speechRate: this.speechRate,
      speechPitch: this.speechPitch,
      error: this.error,
      supported: {
        synthesis: typeof window !== 'undefined' && 'speechSynthesis' in window,
        recognition: this.recognition !== null,
      },
    };
  }

  // Announce text through speech synthesis + ARIA live region
  public speak(text: string, onEnd?: () => void, isShortAnnouncement: boolean = false): void {
    if (!this.synthesis) return;
    if (!this.voiceOverEnabled && !isShortAnnouncement) {
      // If voiceover is explicitly off, only speak when manually requested
    }

    this.stopSpeaking();

    // Clean text for speech synthesis
    const cleanText = text
      .replace(/[*_#`~\[\]]/g, '')
      .replace(/https?:\/\/\S+/g, 'link')
      .replace(/\s+/g, ' ')
      .trim();

    if (!cleanText) return;

    this.lastAnnouncedText = cleanText;

    // Update screen reader live region
    this.updateAriaLive(cleanText);

    const utterance = new SpeechSynthesisUtterance(cleanText);
    if (this.selectedVoice) {
      utterance.voice = this.selectedVoice;
    }
    utterance.rate = this.speechRate;
    utterance.pitch = this.speechPitch;

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.notify();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.notify();
      onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis error:', e);
      this.isSpeaking = false;
      this.notify();
    };

    this.synthesis.speak(utterance);
  }

  private updateAriaLive(text: string) {
    if (typeof document === 'undefined') return;
    let liveRegion = document.getElementById('a11y-voiceover-live-region');
    if (!liveRegion) {
      liveRegion = document.createElement('div');
      liveRegion.id = 'a11y-voiceover-live-region';
      liveRegion.setAttribute('aria-live', 'assertive');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }
    liveRegion.textContent = text;
  }

  // Stop currently playing speech
  public stopSpeaking(): void {
    if (this.synthesis && (this.synthesis.speaking || this.isSpeaking)) {
      this.synthesis.cancel();
      this.isSpeaking = false;
      this.notify();
    }
  }

  // Toggle VoiceOver on/off
  public toggleVoiceOver(): boolean {
    this.voiceOverEnabled = !this.voiceOverEnabled;
    try {
      localStorage.setItem('visionai_voiceover', String(this.voiceOverEnabled));
    } catch (e) {}

    if (this.voiceOverEnabled) {
      this.speak('Voice Over enabled. Navigation audio guidance is now active. Press V to disable, or press R to hear the current page description.');
    } else {
      this.stopSpeaking();
      this.updateAriaLive('Voice Over disabled.');
    }
    this.notify();
    return this.voiceOverEnabled;
  }

  public setVoiceOver(enabled: boolean) {
    this.voiceOverEnabled = enabled;
    try {
      localStorage.setItem('visionai_voiceover', String(enabled));
    } catch (e) {}
    this.notify();
  }

  // Toggle High Contrast Mode
  public toggleHighContrast(): boolean {
    this.highContrast = !this.highContrast;
    try {
      localStorage.setItem('visionai_highcontrast', String(this.highContrast));
    } catch (e) {}
    this.speak(this.highContrast ? 'High contrast accessibility theme enabled' : 'High contrast disabled');
    this.notify();
    return this.highContrast;
  }

  // Toggle Large Text Mode
  public toggleLargeText(): boolean {
    this.largeText = !this.largeText;
    try {
      localStorage.setItem('visionai_largetext', String(this.largeText));
    } catch (e) {}
    this.speak(this.largeText ? 'Large text accessibility mode activated' : 'Standard text size restored');
    this.notify();
    return this.largeText;
  }

  // Toggle or start voice recognition for navigation commands
  public toggleVoiceListening(): void {
    if (this.isListening) {
      this.stopListening();
      this.speak('Voice navigation microphone turned off');
    } else {
      this.startListening();
      this.speak('Listening for voice commands. Say Go to Studio, Describe Image, Read Page, or Help.');
    }
  }

  public startListening(onTranscript?: (text: string) => void): void {
    if (!this.recognition) {
      this.error = 'Speech Recognition is not supported in this browser.';
      this.notify();
      return;
    }

    try {
      this.stopSpeaking();
      this.transcript = '';
      this.customTranscriptCallback = onTranscript || null;
      this.isManualListening = true;
      this.recognition.start();
    } catch (err: any) {
      // If already started, update callback
      if (onTranscript) {
        this.customTranscriptCallback = onTranscript;
      }
      console.warn('Recognition start warning:', err);
    }
  }

  public stopListening(): void {
    this.isManualListening = false;
    this.customTranscriptCallback = null;
    clearTimeout(this.recognitionRestartTimeout);
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        // ignore
      }
      this.isListening = false;
      this.notify();
    }
  }

  public setRate(rate: number) {
    this.speechRate = Math.max(0.6, Math.min(2.0, rate));
    try {
      localStorage.setItem('visionai_speechrate', String(this.speechRate));
    } catch (e) {}
    this.notify();
  }

  public increaseRate() {
    this.setRate(Math.min(2.0, +(this.speechRate + 0.2).toFixed(1)));
    this.speak(`Speech rate increased to ${this.speechRate} times speed`);
  }

  public decreaseRate() {
    this.setRate(Math.max(0.6, +(this.speechRate - 0.2).toFixed(1)));
    this.speak(`Speech rate decreased to ${this.speechRate} times speed`);
  }

  public setPitch(pitch: number) {
    this.speechPitch = Math.max(0.5, Math.min(1.8, pitch));
    this.notify();
  }
}

export const voiceEngine = new VoiceEngineService();
