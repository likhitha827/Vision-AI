import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Eye, 
  Zap, 
  Cpu, 
  Scan, 
  Layers, 
  ShieldCheck, 
  Activity, 
  CheckCircle2, 
  Terminal, 
  Globe,
  Sliders,
  Check,
  Volume2,
  Headphones
} from 'lucide-react';
import { ScreenId } from '../../types';
import { soundEffects } from '../../utils/audioSynth';
import { voiceEngine } from '../../utils/voiceEngine';
import { TRUSTED_COMPANIES, SAMPLE_IMAGES } from '../../data/mockData';
import { SCREEN_NARRATIONS } from '../../data/screenNarrations';

interface HomeScreenProps {
  onNavigate: (screen: ScreenId) => void;
  onLaunchStudio: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate, onLaunchStudio }) => {
  const [scanActive, setScanActive] = useState(true);
  const [scanProgress, setScanProgress] = useState(45);
  const [activeSampleIndex, setActiveSampleIndex] = useState(0);

  const currentSample = SAMPLE_IMAGES[activeSampleIndex];

  useEffect(() => {
    if (!scanActive) return;
    const interval = setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 5 : prev + 1.5));
    }, 60);
    return () => clearInterval(interval);
  }, [scanActive]);

  const handleNarrateHome = () => {
    soundEffects.playSelect();
    const narration = SCREEN_NARRATIONS.home;
    const fullText = `${narration.title}. ${narration.summary} ${narration.keySections.join(' ')} ${narration.interactiveHints}`;
    voiceEngine.speak(fullText);
  };

  return (
    <div 
      className="w-full text-slate-100 space-y-20 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      role="main"
      aria-label="Vision AI Platform Home"
    >
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center space-y-6 max-w-4xl mx-auto pt-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-blue-400"></span>
          <span>Multimodal Intelligence Engine v4.2</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">Sub-45ms Inference Latency</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-3xl leading-[1.15]">
          Semantic visual intelligence at <span className="text-blue-400">production scale</span>.
        </h1>

        <p className="text-base sm:text-lg text-slate-400 max-w-2xl font-normal leading-relaxed">
          Transform raw pixels into deep semantic comprehension, spatial object localization, and WCAG-compliant accessibility descriptions with millisecond precision.
        </p>

        {/* Action Buttons with Voice Narration */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {/* Audio Overview Button for Visually Impaired Navigation */}
          <button
            id="home-btn-narrate-overview"
            onClick={handleNarrateHome}
            data-voice-description="Narrate Home Overview button. Press Enter to listen to a complete spoken audio guide of this platform."
            className="px-5 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-white border border-blue-500/40 font-medium text-sm transition-all flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span>Spoken Overview</span>
          </button>

          <button
            id="home-btn-launch-studio"
            onClick={() => {
              soundEffects.playSelect();
              onLaunchStudio();
            }}
            data-voice-description="Open Interactive Studio button. Press Enter or key 3 to launch the perception and bounding box studio."
            className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Interactive Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            id="home-btn-view-features"
            onClick={() => {
              soundEffects.playHover();
              onNavigate('features');
            }}
            data-voice-description="Explore Capabilities button. Press Enter or key 2 to view the features matrix."
            className="px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <Eye className="w-4 h-4 text-slate-400" />
            <span>Explore Capabilities</span>
          </button>

          <button
            id="home-btn-view-docs"
            onClick={() => {
              soundEffects.playHover();
              onNavigate('docs');
            }}
            data-voice-description="API Documentation button. Press Enter or key 6 to open the REST and WebSocket developer documentation."
            className="px-5 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-sm transition-all flex items-center gap-2 cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-slate-400" />
            <span>API Docs</span>
          </button>
        </div>
      </div>

      {/* Live Interactive Telemetry Showcase Card */}
      <div 
        className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden"
        role="region"
        aria-label="Live Multimodal Stream Telemetry Showcase"
      >
        {/* Card Header Bar */}
        <div className="flex flex-wrap items-center justify-between px-5 py-3 bg-slate-950/80 border-b border-slate-800 text-xs font-mono text-slate-400 gap-2">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
            </div>
            <span className="text-slate-600">|</span>
            <span className="text-slate-300 font-sans font-medium">Live Multimodal Stream</span>
          </div>

          {/* Sample Switcher Pills */}
          <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
            {SAMPLE_IMAGES.map((sample, idx) => (
              <button
                key={sample.id}
                onClick={() => {
                  soundEffects.playHover();
                  setActiveSampleIndex(idx);
                  voiceEngine.speak(`Selected sample: ${sample.title}. ${sample.defaultAnalysis.objects.length} objects detected.`);
                }}
                data-voice-description={`Sample ${sample.category}: ${sample.title}. Press Enter to inspect.`}
                className={`px-2.5 py-1 rounded text-[11px] font-sans transition-colors cursor-pointer ${
                  activeSampleIndex === idx
                    ? 'bg-blue-600 text-white font-medium'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {sample.category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Latency: 41.2ms</span>
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400 font-sans">Gemini 3.7 Flash</span>
          </div>
        </div>

        {/* Dual Split Inspection Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Left: Interactive Media Canvas */}
          <div className="lg:col-span-7 relative bg-slate-950 flex items-center justify-center min-h-[360px] sm:min-h-[440px] p-4 overflow-hidden group">
            <img
              src={currentSample.url}
              alt={currentSample.defaultAnalysis.accessibilityAltText || currentSample.title}
              className="w-full h-full object-cover rounded-xl"
            />

            {/* Subtle Radar Scan Line */}
            {scanActive && (
              <div
                className="absolute inset-x-0 h-0.5 bg-blue-400/80 pointer-events-none transition-all duration-75 shadow-sm"
                style={{ top: `${scanProgress}%` }}
              >
                <div className="absolute right-4 -top-5 px-2 py-0.5 rounded bg-slate-900 border border-blue-500/40 text-[10px] font-mono text-blue-400">
                  SCAN: {Math.round(scanProgress)}%
                </div>
              </div>
            )}

            {/* Bounding Box Visuals */}
            {currentSample.defaultAnalysis.objects.map((obj, i) => (
              <div
                key={i}
                className="absolute border border-blue-400/90 rounded-md bg-blue-500/10 p-1.5 flex flex-col justify-between pointer-events-none"
                style={{
                  top: `${obj.boundingBox ? obj.boundingBox.ymin / 10 : 20 + i * 25}%`,
                  left: `${obj.boundingBox ? obj.boundingBox.xmin / 10 : 20 + i * 20}%`,
                  width: `${obj.boundingBox ? (obj.boundingBox.xmax - obj.boundingBox.xmin) / 10 : 38}%`,
                  height: `${obj.boundingBox ? (obj.boundingBox.ymax - obj.boundingBox.ymin) / 10 : 32}%`,
                }}
              >
                <div className="flex justify-between items-start">
                  <span className="bg-slate-900/90 text-blue-300 text-[10px] font-mono px-1.5 py-0.5 rounded border border-blue-500/30">
                    {obj.label} ({(obj.confidence * 100).toFixed(0)}%)
                  </span>
                </div>
                {obj.attributes && (
                  <span className="text-[9px] font-mono text-slate-300 bg-slate-950/80 px-1 rounded self-end">
                    {obj.attributes}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Right: Live Telemetry & Structured Insights */}
          <div className="lg:col-span-5 p-6 bg-slate-900/90 flex flex-col justify-between space-y-6 border-t lg:border-t-0 lg:border-l border-slate-800">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> Multimodal Perception
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  {currentSample.defaultAnalysis.confidenceScore}% Confidence
                </span>
              </div>

              {/* Deep Caption Box */}
              <div 
                className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5"
                tabIndex={0}
                data-voice-description={`Deep semantic caption: ${currentSample.defaultAnalysis.deepCaption}`}
              >
                <div className="text-xs font-medium text-slate-400 flex items-center justify-between">
                  <span>Deep Semantic Synthesis:</span>
                  <button
                    onClick={() => {
                      soundEffects.playSelect();
                      voiceEngine.speak(currentSample.defaultAnalysis.deepCaption);
                    }}
                    className="text-[11px] text-blue-400 hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3 h-3" /> Listen
                  </button>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed font-sans">
                  "{currentSample.defaultAnalysis.deepCaption}"
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                <div 
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800"
                  tabIndex={0}
                  data-voice-description={`Entities localized: ${currentSample.defaultAnalysis.objects.length} objects`}
                >
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Entities Localized</span>
                  <span className="text-slate-200 font-semibold text-sm">
                    {currentSample.defaultAnalysis.objects.length} Objects
                  </span>
                </div>
                <div 
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800"
                  tabIndex={0}
                  data-voice-description={`Mood and emotional tone: ${currentSample.defaultAnalysis.emotionalTone}`}
                >
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">Mood & Tone</span>
                  <span className="text-blue-400 font-semibold text-sm">
                    {currentSample.defaultAnalysis.emotionalTone}
                  </span>
                </div>
                <div 
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800"
                  tabIndex={0}
                  data-voice-description="Time to first token latency: 41.8 milliseconds"
                >
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">TTFT Latency</span>
                  <span className="text-emerald-400 font-semibold text-sm">41.8 ms</span>
                </div>
                <div 
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800"
                  tabIndex={0}
                  data-voice-description="WCAG Alt-Text standard: Level AAA compliant"
                >
                  <span className="text-slate-500 block text-[10px] uppercase font-mono">WCAG Alt-Text</span>
                  <span className="text-emerald-400 font-semibold text-sm">Level AAA</span>
                </div>
              </div>

              {/* Extracted Color Chips */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-mono text-slate-400 uppercase">Chromatic Balance:</span>
                <div className="flex gap-2">
                  {currentSample.defaultAnalysis.colorPalette.map((col, idx) => (
                    <div
                      key={idx}
                      className="flex-1 p-1.5 rounded bg-slate-950 border border-slate-800 text-center"
                      tabIndex={0}
                      data-voice-description={`Color ${col.name}, hex ${col.hex}`}
                    >
                      <div className="w-full h-4 rounded mb-1" style={{ backgroundColor: col.hex }} />
                      <span className="text-[9px] font-mono text-slate-400 block">{col.hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                id="home-toggle-scan"
                onClick={() => {
                  soundEffects.playHover();
                  setScanActive(!scanActive);
                  voiceEngine.speak(scanActive ? 'Radar scanning paused' : 'Radar scanning resumed');
                }}
                data-voice-description="Toggle live radar scanner animation button"
                className="text-xs text-slate-400 hover:text-slate-200 flex items-center gap-1.5 cursor-pointer font-medium"
              >
                <Scan className="w-3.5 h-3.5 text-blue-400" />
                <span>{scanActive ? 'Pause Scan' : 'Resume Scan'}</span>
              </button>

              <button
                id="home-try-custom-img"
                onClick={() => {
                  soundEffects.playSelect();
                  onLaunchStudio();
                }}
                data-voice-description="Test in Studio button. Press Enter to inspect custom images."
                className="text-xs font-medium text-slate-200 hover:text-white flex items-center gap-1.5 cursor-pointer bg-slate-800 hover:bg-slate-700 px-3.5 py-1.5 rounded-lg border border-slate-700 transition-colors"
              >
                <span>Test in Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Architecture Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
          tabIndex={0}
          data-voice-description="Pillar 1: Sub-45 millisecond Neural Latency. Quantized multimodal tensor kernels optimized for real-time video streams."
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Sub-45ms Neural Latency</h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
            Quantized multimodal tensor kernels optimized for real-time video streams, autonomous systems, and high-throughput enterprise catalog indexing.
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
          tabIndex={0}
          data-voice-description="Pillar 2: Deep Contextual Deconstruction. Computes optical reflectivity, light angles, mood semantics, color palettes, and inter-subject relationships."
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Deep Contextual Deconstruction</h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
            Goes beyond surface labels. Computes optical reflectivity, light angles, mood semantics, color palettes, and inter-subject relationships.
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
          tabIndex={0}
          data-voice-description="Pillar 3: WCAG AAA Accessibility & Compliance. Automated alt-text generation compliant with Section 508 and WCAG 2.2."
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">WCAG AAA Accessibility & Compliance</h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-normal">
            Automated alt-text generation compliant with Section 508 and WCAG 2.2, zero data retention privacy guarantees, and private VPC readiness.
          </p>
        </div>
      </div>

      {/* Enterprise Key Performance Stats */}
      <div 
        className="p-8 rounded-2xl bg-slate-900 border border-slate-800"
        role="region"
        aria-label="Enterprise Key Performance Metrics"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
          <div 
            className="p-2 space-y-1"
            tabIndex={0}
            data-voice-description="Median Time To First Token Latency: 42 milliseconds"
          >
            <div className="text-3xl sm:text-4xl font-bold text-white font-mono">
              42ms
            </div>
            <div className="text-xs text-slate-400 font-medium">Median TTFT Latency</div>
          </div>
          <div 
            className="p-2 space-y-1 pt-4 md:pt-2"
            tabIndex={0}
            data-voice-description="Semantic Precision: 99.4 percent"
          >
            <div className="text-3xl sm:text-4xl font-bold text-emerald-400 font-mono">
              99.4%
            </div>
            <div className="text-xs text-slate-400 font-medium">Semantic Precision</div>
          </div>
          <div 
            className="p-2 space-y-1 pt-4 md:pt-2"
            tabIndex={0}
            data-voice-description="Images Analyzed: Over 100 Million"
          >
            <div className="text-3xl sm:text-4xl font-bold text-blue-400 font-mono">
              100M+
            </div>
            <div className="text-xs text-slate-400 font-medium">Images Analyzed</div>
          </div>
          <div 
            className="p-2 space-y-1 pt-4 md:pt-2"
            tabIndex={0}
            data-voice-description="Uptime Guarantee: 99.99 percent SLA"
          >
            <div className="text-3xl sm:text-4xl font-bold text-slate-200 font-mono">
              99.99%
            </div>
            <div className="text-xs text-slate-400 font-medium">Uptime Guarantee</div>
          </div>
        </div>
      </div>

      {/* Trusted By Enterprise Banner */}
      <div className="text-center space-y-4 pt-2">
        <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
          Engineered for global vision teams & accessibility champions
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-75">
          {TRUSTED_COMPANIES.map((company) => (
            <div 
              key={company.name} 
              className="flex items-center gap-2 group cursor-pointer"
              tabIndex={0}
              data-voice-description={`Partner company: ${company.name}, Category: ${company.tag}`}
            >
              <span className="w-2 h-2 rounded-full bg-blue-500/60"></span>
              <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                {company.name}
              </span>
              <span className="text-[10px] font-mono text-slate-600">[{company.tag}]</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
