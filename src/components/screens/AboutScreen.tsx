import React, { useState } from 'react';
import { 
  Users, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  Globe, 
  Award, 
  Cpu, 
  Layers, 
  Code2, 
  Mail, 
  MapPin, 
  ExternalLink,
  Headphones
} from 'lucide-react';
import { TEAM_MEMBERS } from '../../data/mockData';
import { soundEffects } from '../../utils/audioSynth';
import { voiceEngine } from '../../utils/voiceEngine';
import { SCREEN_NARRATIONS } from '../../data/screenNarrations';
import confetti from 'canvas-confetti';

export const AboutScreen: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    tier: 'Enterprise Inquiry',
  });

  const handleNarrateAbout = () => {
    soundEffects.playSelect();
    const narration = SCREEN_NARRATIONS.about;
    const fullText = `${narration.title}. ${narration.summary} ${narration.keySections.join(' ')} ${narration.interactiveHints}`;
    voiceEngine.speak(fullText);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      voiceEngine.speak('Please fill in your name, email, and message before sending.');
      return;
    }

    soundEffects.playSuccess();
    setFormSubmitted(true);
    voiceEngine.speak(`Thank you, ${formData.name}. Your inquiry has been sent to our enterprise team.`);
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#3b82f6', '#6366f1', '#10b981'],
    });
  };

  return (
    <div 
      className="w-full text-slate-100 space-y-16 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      role="main"
      aria-label="About Vision AI & Security Compliance"
    >
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
          <Users className="w-3.5 h-3.5" />
          <span>Mission & Core Team</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Bridging Visuals & Multimodal AI
        </h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          We believe vision is more than classification. We build multimodal intelligence models that perceive light, spatial geometry, accessibility nuance, and emotional context just like human eyes.
        </p>

        {/* Audio Overview Trigger */}
        <div className="flex justify-center pt-2">
          <button
            id="about-btn-narrate"
            onClick={handleNarrateAbout}
            data-voice-description="Narrate About Vision AI button. Press Enter to listen to a spoken overview of our mission and security compliance."
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 border border-blue-500/40 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span>Spoken Mission Overview</span>
          </button>
        </div>
      </div>

      {/* Core Architecture Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
          tabIndex={0}
          data-voice-description="Architecture Pillar: Tensor Cross-Attention. Parallel multi-head cross-attention decoders unify optical pixel grids with textual semantics."
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Tensor Cross-Attention</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Parallel multi-head cross-attention decoders unify optical pixel grids with textual semantics at high-frequency frame rates.
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
          tabIndex={0}
          data-voice-description="Architecture Pillar: Spatial Scene Graph. Real-time graph reasoning that tracks subject-to-subject spatial vectors."
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Spatial Scene Graph</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Real-time graph reasoning that tracks subject-to-subject spatial vectors, depth occlusions, and atmospheric diffusion indices.
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
          tabIndex={0}
          data-voice-description="Architecture Pillar: Ethical and Accessible AI. Trained with strict anti-bias filters and automated WCAG 2.2 AAA validation."
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Ethical & Accessible AI</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Trained with strict anti-bias filters and automated WCAG 2.2 AAA validation to ensure universal accessibility.
          </p>
        </div>
      </div>

      {/* Leadership & Engineering Team */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold text-white">Research & Engineering Leadership</h2>
          <p className="text-xs text-slate-400">Vision researchers and distributed systems engineers.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              tabIndex={0}
              data-voice-description={`Team Leader: ${member.name}, Role: ${member.role}. Bio: ${member.bio}`}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-4 text-center group"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-slate-700 group-hover:border-blue-500 transition-colors"
              />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">{member.name}</h4>
                <p className="text-xs text-blue-400 font-medium">{member.role}</p>
                <p className="text-[11px] text-slate-400 pt-1 leading-relaxed font-normal">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Partnership Form */}
      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-1">
          <h3 className="text-xl font-bold text-white">Get in Touch with Engineering</h3>
          <p className="text-xs text-slate-400">Have specific deployment, accessibility, or security questions?</p>
        </div>

        {formSubmitted ? (
          <div className="p-6 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h4 className="text-sm font-bold text-white">Message Dispatched</h4>
            <p className="text-xs text-slate-300">
              Our engineering team will review your requirements and respond within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Dr. Alex Chen"
                  data-voice-description="Your full name input field"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="alex@enterprise.com"
                  data-voice-description="Your email address input field"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Message / Requirements *</label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your visual perception use-case, throughput, or compliance needs..."
                data-voice-description="Message and requirements text field"
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              data-voice-description="Submit Contact Message button. Press Enter to send."
              className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
              <span>Send Message to Solutions Team</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
