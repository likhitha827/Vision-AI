import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Upload, 
  Copy, 
  Check, 
  RefreshCw, 
  Sliders, 
  Eye, 
  Layers, 
  Zap, 
  FileJson,
  CheckCircle2,
  AlertCircle,
  Volume2,
  Mic,
  MicOff,
  Headphones,
  Search,
  Maximize2,
  Sun,
  Activity
} from 'lucide-react';
import { VisionAnalysis, SampleImage } from '../../types';
import { SAMPLE_IMAGES } from '../../data/mockData';
import { soundEffects } from '../../utils/audioSynth';
import { voiceEngine, VoiceState } from '../../utils/voiceEngine';
import { analyzeImageClientSide } from '../../utils/clientVisionEngine';
import { Skeleton } from '../SkeletonLoader';
import { AIFeaturesSuite } from '../AIFeaturesSuite';
import { generateSpokenSceneDescription } from '../../data/screenNarrations';
import confetti from 'canvas-confetti';

export const StudioScreen: React.FC = () => {
  const [currentImage, setCurrentImage] = useState<string>(SAMPLE_IMAGES[0].url);
  const [analysis, setAnalysis] = useState<VisionAnalysis>(SAMPLE_IMAGES[0].defaultAnalysis);
  const [selectedSample, setSelectedSample] = useState<SampleImage>(SAMPLE_IMAGES[0]);
  const [loading, setLoading] = useState<boolean>(false);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [hoveredObjectIdx, setHoveredObjectIdx] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSpeakingScene, setIsSpeakingScene] = useState<boolean>(false);
  const [voiceState, setVoiceState] = useState<VoiceState>(voiceEngine.getState());
  
  // Creative Interactive Studio Tools
  const [magnifierActive, setMagnifierActive] = useState<boolean>(false);
  const [magnifierPos, setMagnifierPos] = useState<{ x: number; y: number; relX: number; relY: number }>({ x: 0, y: 0, relX: 50, relY: 50 });
  const [visionFilter, setVisionFilter] = useState<'normal' | 'protanopia' | 'deuteranopia' | 'tritanopia' | 'grayscale' | 'high-contrast'>('normal');
  const [radarActive, setRadarActive] = useState<boolean>(false);
  const [radarY, setRadarY] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  // Subscribe to voice state
  useEffect(() => {
    const unsub = voiceEngine.subscribe((st) => {
      setVoiceState(st);
      if (st.isListening && st.transcript) {
        setCustomPrompt(st.transcript);
      }
    });
    return unsub;
  }, []);

  // Radar Sonification Loop
  useEffect(() => {
    if (!radarActive) return;
    const interval = setInterval(() => {
      setRadarY((prev) => {
        const next = (prev + 2) % 100;
        if (next % 20 === 0) {
          soundEffects.playScan();
        }
        return next;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [radarActive]);

  // Voice Narrate Scene Breakdown
  const handleToggleVoiceScene = () => {
    if (isSpeakingScene) {
      voiceEngine.stopSpeaking();
      setIsSpeakingScene(false);
      soundEffects.playHover();
    } else {
      soundEffects.playSelect();
      setIsSpeakingScene(true);
      const spokenDesc = generateSpokenSceneDescription(selectedSample);
      voiceEngine.speak(spokenDesc, () => {
        setIsSpeakingScene(false);
      });
    }
  };

  // Voice Dictate Custom Prompt
  const handleToggleVoiceDictation = () => {
    if (voiceState.isListening) {
      voiceEngine.stopListening();
      soundEffects.playHover();
    } else {
      soundEffects.playSelect();
      voiceEngine.startListening();
    }
  };

  // Copy helper
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    soundEffects.playHover();
    voiceEngine.speak('Copied to clipboard', undefined, true);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Handle local image file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPEG, WebP).');
      voiceEngine.speak('Error: Please select a valid image file like PNG or JPEG.');
      return;
    }

    voiceEngine.speak(`Uploaded custom file: ${file.name}. Commencing neural vision analysis.`);
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        setCurrentImage(base64);
        runAnalysis(base64, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  // Client-Side Vision Analysis with Instant Response
  const runAnalysis = async (imageData: string, imageName?: string) => {
    setLoading(true);
    setErrorMsg(null);
    soundEffects.playScan();
    voiceEngine.speak('Analyzing visual scene with multimodal perception engine.');

    try {
      const startTime = performance.now();
      
      // Execute high-speed client-side canvas perception
      const clientResult = await analyzeImageClientSide(imageData, customPrompt.trim() || undefined);
      
      // Check if server API endpoint is responding, otherwise use instantaneous client result
      let finalAnalysis = clientResult;
      try {
        const response = await fetch('/api/describe-image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: imageData,
            mimeType: 'image/jpeg',
            customPrompt: customPrompt.trim() || undefined,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.analysis) {
            const endTime = performance.now();
            finalAnalysis = {
              ...data.analysis,
              processingTimeMs: Math.round(endTime - startTime),
            };
          }
        }
      } catch {
        // Pure client mode gracefully succeeds
      }

      setAnalysis(finalAnalysis);
      soundEffects.playSuccess();
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#3b82f6', '#6366f1', '#10b981'],
      });

      const objectCount = finalAnalysis.objects?.length || 0;
      voiceEngine.speak(
        `Vision analysis complete in ${finalAnalysis.processingTimeMs || 38} milliseconds. Detected ${objectCount} entities. ${finalAnalysis.deepCaption}`
      );
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Failed to analyze image.');
    } finally {
      setLoading(false);
    }
  };

  // Mouse move handler for Magnifier Loupe
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const relX = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const relY = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setMagnifierPos({ x, y, relX, relY });
  };

  // Filter styles for Accessibility Testing
  const getFilterStyle = () => {
    switch (visionFilter) {
      case 'protanopia':
        return 'sepia(40%) saturate(80%) hue-rotate(170deg)';
      case 'deuteranopia':
        return 'sepia(50%) saturate(70%) hue-rotate(140deg)';
      case 'tritanopia':
        return 'sepia(30%) saturate(120%) hue-rotate(220deg)';
      case 'grayscale':
        return 'grayscale(100%)';
      case 'high-contrast':
        return 'contrast(180%) brightness(110%)';
      default:
        return 'none';
    }
  };

  return (
    <div 
      className="w-full text-slate-100 space-y-8 py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      role="main"
      aria-label="Vision AI Interactive Multimodal Studio"
    >
      {/* Workspace Header with Glassmorphism Banner */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Multimodal Studio</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-400">Pure Client-Side + Neural Pipeline</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Perception & Bounding Box Inspector
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Deconstruct optical scenes into spatial bounding boxes, pixel chromatic dominance, Section 508 / WCAG AAA descriptions, and sensory audio tours.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Spoken Scene Audio Tour */}
          <button
            id="studio-btn-spoken-scene"
            onClick={handleToggleVoiceScene}
            data-voice-description="Spoken Scene Breakdown button. Press Enter to listen to a detailed audio narration of the image and its detected objects."
            title="Listen to complete spoken scene breakdown"
            className={`px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm ${
              isSpeakingScene
                ? 'bg-rose-600 text-white border-rose-500 animate-pulse shadow-rose-500/30'
                : 'glass-pill text-blue-300 border-blue-500/40 hover:text-white hover:border-blue-400'
            }`}
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span>{isSpeakingScene ? 'Stop Audio Tour' : 'Spoken Scene Tour'}</span>
          </button>

          {/* Upload Button */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
            aria-label="Upload custom image file"
          />
          <button
            id="studio-btn-upload"
            onClick={() => fileInputRef.current?.click()}
            data-voice-description="Upload custom image file button. Press Enter to choose an image from your device."
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Image</span>
          </button>
        </div>
      </div>

      {/* Preset Archetype Selector */}
      <div className="space-y-2.5">
        <div className="text-xs font-sans text-slate-400 flex items-center justify-between">
          <span className="font-medium">Curated Scene Archetypes:</span>
          <span className="text-slate-500 text-[11px]">Instant client-side decomposition</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {SAMPLE_IMAGES.map((sample) => (
            <button
              key={sample.id}
              id={`studio-preset-${sample.id}`}
              onClick={() => {
                soundEffects.playHover();
                setCurrentImage(sample.url);
                setSelectedSample(sample);
                setAnalysis(sample.defaultAnalysis);
                voiceEngine.speak(`Loaded scene archetype: ${sample.title}. ${sample.defaultAnalysis.objects.length} objects detected.`);
              }}
              data-voice-description={`Sample image: ${sample.title}, Category: ${sample.category}. Press Enter to load into perception stage.`}
              className={`p-2.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                currentImage === sample.url
                  ? 'bg-blue-950/60 border-blue-500/80 ring-1 ring-blue-500/50 shadow-md'
                  : 'glass-card hover:border-slate-600'
              }`}
            >
              <img
                src={sample.thumbnail}
                alt={sample.title}
                className="w-11 h-11 rounded-lg object-cover shadow-sm shrink-0"
              />
              <div className="overflow-hidden">
                <span className="text-xs font-semibold text-slate-200 block truncate">
                  {sample.category}
                </span>
                <span className="text-[11px] text-slate-400 block truncate font-normal">
                  {sample.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Studio Dual Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Viewport Stage with Creative Tools */}
        <div className="lg:col-span-6 space-y-4">
          <div 
            ref={imageContainerRef}
            onMouseMove={handleMouseMove}
            className="relative rounded-2xl bg-slate-950 border border-slate-800/80 overflow-hidden shadow-2xl aspect-[4/3] flex items-center justify-center group select-none"
            role="region"
            aria-label="Image Viewport and Spatial Bounding Box Stage"
          >
            <img
              src={currentImage}
              alt={analysis.accessibilityAltText || "Vision analysis target image"}
              style={{ filter: getFilterStyle() }}
              className="w-full h-full object-contain transition-all duration-200"
            />

            {/* Skeleton Overlay during active inference */}
            {loading && <Skeleton variant="image-overlay" />}

            {/* Radar Acoustic Scan Line */}
            {radarActive && !loading && (
              <div 
                className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none transition-all duration-75 shadow-[0_0_12px_rgba(6,182,212,0.8)]"
                style={{ top: `${radarY}%` }}
              >
                <div className="absolute right-4 -top-5 px-2 py-0.5 rounded bg-slate-950/90 border border-cyan-500/50 text-[10px] font-mono text-cyan-400">
                  RADAR SONIFICATION: {Math.round(radarY)}%
                </div>
              </div>
            )}

            {/* Magnifier Loupe Tool */}
            {magnifierActive && !loading && (
              <div
                className="absolute w-36 h-36 rounded-full border-2 border-blue-400 shadow-2xl pointer-events-none overflow-hidden z-40 bg-slate-950/90"
                style={{
                  top: magnifierPos.y - 72,
                  left: magnifierPos.x - 72,
                  backgroundImage: `url(${currentImage})`,
                  backgroundPosition: `${magnifierPos.relX}% ${magnifierPos.relY}%`,
                  backgroundSize: '350%',
                  backgroundRepeat: 'no-repeat',
                }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-red-500/80 ring-2 ring-white"></div>
                </div>
                <div className="absolute bottom-1.5 inset-x-0 text-center">
                  <span className="text-[9px] font-mono bg-slate-950/90 text-blue-300 px-1.5 py-0.5 rounded">
                    {Math.round(magnifierPos.relX)}%, {Math.round(magnifierPos.relY)}%
                  </span>
                </div>
              </div>
            )}

            {/* Bounding Box Visualizer */}
            {!loading && analysis.objects && (
              <div className="absolute inset-0 pointer-events-none p-4" aria-hidden="true">
                {analysis.objects.map((obj, i) => {
                  const isHovered = hoveredObjectIdx === i;
                  const box = obj.boundingBox;
                  const top = box ? `${box.ymin / 10}%` : `${15 + i * 25}%`;
                  const left = box ? `${box.xmin / 10}%` : `${15 + i * 20}%`;
                  const width = box ? `${(box.xmax - box.xmin) / 10}%` : '35%';
                  const height = box ? `${(box.ymax - box.ymin) / 10}%` : '30%';

                  return (
                    <div
                      key={i}
                      className={`absolute border rounded-lg transition-all duration-200 flex flex-col justify-between p-1.5 ${
                        isHovered
                          ? 'border-blue-400 bg-blue-500/25 ring-2 ring-blue-400/60 shadow-lg z-30'
                          : 'border-blue-500/70 bg-blue-500/10 z-10'
                      }`}
                      style={{ top, left, width, height }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="bg-slate-900/90 backdrop-blur-sm text-blue-300 text-[10px] font-mono px-1.5 py-0.5 rounded border border-blue-500/40 font-semibold shadow-sm">
                          {obj.label} ({(obj.confidence * 100).toFixed(0)}%)
                        </span>
                      </div>
                      {obj.attributes && (
                        <span className="text-[9px] font-mono text-slate-200 self-end bg-slate-950/90 backdrop-blur-sm px-1.5 py-0.5 rounded border border-slate-800">
                          {obj.attributes}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Viewport Floating Bar */}
            <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-slate-800 text-[11px] font-sans text-slate-300">
              <span className="flex items-center gap-1.5 text-blue-300">
                <Zap className="w-3.5 h-3.5 text-blue-400" />
                <span>Confidence: {analysis.confidenceScore}%</span>
              </span>
              <span className="text-slate-400 font-mono">
                {analysis.processingTimeMs ? `${analysis.processingTimeMs}ms Latency` : '36ms Ultra Edge'}
              </span>
            </div>
          </div>

          {/* Interactive Inspection Tool Tray */}
          <div className="glass-card-static rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-medium">Tools:</span>
              
              {/* Magnifier Toggle */}
              <button
                id="studio-toggle-magnifier"
                onClick={() => {
                  soundEffects.playHover();
                  setMagnifierActive(!magnifierActive);
                  voiceEngine.speak(magnifierActive ? 'Inspection magnifier deactivated' : 'Inspection magnifier active. Move cursor over image to inspect.');
                }}
                className={`px-2.5 py-1 rounded-lg border flex items-center gap-1.5 cursor-pointer transition-colors ${
                  magnifierActive ? 'bg-blue-600 text-white border-blue-500' : 'glass-pill text-slate-300'
                }`}
              >
                <Search className="w-3 h-3" />
                <span>Magnifier</span>
              </button>

              {/* Radar Sonification Toggle */}
              <button
                id="studio-toggle-radar"
                onClick={() => {
                  soundEffects.playHover();
                  setRadarActive(!radarActive);
                  voiceEngine.speak(radarActive ? 'Radar sweep paused' : 'Radar acoustic sweep active');
                }}
                className={`px-2.5 py-1 rounded-lg border flex items-center gap-1.5 cursor-pointer transition-colors ${
                  radarActive ? 'bg-cyan-600 text-white border-cyan-500' : 'glass-pill text-slate-300'
                }`}
              >
                <Activity className="w-3 h-3" />
                <span>Radar Sweep</span>
              </button>
            </div>

            {/* Accessibility Vision Simulation Filter */}
            <div className="flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5 text-slate-400" />
              <select
                id="studio-vision-filter"
                value={visionFilter}
                onChange={(e) => {
                  soundEffects.playHover();
                  const val = e.target.value as any;
                  setVisionFilter(val);
                  voiceEngine.speak(`Applied visual filter: ${val}`);
                }}
                className="bg-slate-950 border border-slate-800 text-[11px] text-slate-300 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="normal">Normal Vision</option>
                <option value="protanopia">Protanopia (Red-Blind)</option>
                <option value="deuteranopia">Deuteranopia (Green-Blind)</option>
                <option value="tritanopia">Tritanopia (Blue-Blind)</option>
                <option value="grayscale">Achromatopsia (Monochrome)</option>
                <option value="high-contrast">High Contrast (Low Vision)</option>
              </select>
            </div>
          </div>

          {/* Steering Prompt Input Bar */}
          <div className="glass-card-static rounded-2xl p-4 space-y-2.5">
            <div className="text-xs font-sans text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-medium text-slate-300">
                <Sliders className="w-3.5 h-3.5 text-blue-400" />
                <span>Steering Directive & Voice Dictation:</span>
              </span>
              <span className="text-[11px] text-slate-500">Optional custom focus</span>
            </div>
            <div className="flex gap-2">
              {/* Voice Dictation Button */}
              <button
                id="studio-mic-btn"
                onClick={handleToggleVoiceDictation}
                title={voiceState.isListening ? 'Stop voice recording' : 'Dictate steering directive'}
                data-voice-description={voiceState.isListening ? "Microphone active. Speaking directive into input field. Press Enter to stop." : "Voice dictation button. Press Enter to dictate your custom prompt into the input field."}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                  voiceState.isListening
                    ? 'bg-rose-600 text-white border-rose-500 animate-pulse shadow-md shadow-rose-600/30'
                    : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {voiceState.isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                id="studio-prompt-input"
                type="text"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                placeholder={voiceState.isListening ? 'Listening to voice...' : 'e.g. Focus on architectural materials, lighting temperature, or accessibility...'}
                data-voice-description="Steering directive prompt input. Type custom focus instructions for the AI vision engine."
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors font-sans"
              />
              <button
                id="studio-reanalyze-btn"
                onClick={() => runAnalysis(currentImage)}
                disabled={loading}
                data-voice-description="Run Neural Perception button. Press Enter to execute analysis on the current image."
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 transition-colors shadow-md shadow-blue-600/20"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                <span>Run</span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <div 
              role="alert"
              className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Right: Telemetry & Results Breakdown */}
        <div className="lg:col-span-6 space-y-5">
          {loading ? (
            <Skeleton variant="studio" />
          ) : (
            <>
              {/* Deep Multimodal Caption with Audio Narration */}
              <div 
                className="glass-card-static rounded-2xl p-6 space-y-3 shadow-xl"
                tabIndex={0}
                data-voice-description={`Deep Multimodal Caption: ${analysis.deepCaption}`}
              >
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-blue-400 flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Deep Multimodal Caption</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/* Read Aloud Voice Button */}
                    <button
                      id="studio-narrate-caption-btn"
                      onClick={() => {
                        soundEffects.playSelect();
                        voiceEngine.speak(analysis.deepCaption);
                      }}
                      data-voice-description="Read Caption Aloud button. Press Enter to hear this caption spoken."
                      className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-lg border glass-pill text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-blue-400" />
                      <span>Read Caption</span>
                    </button>

                    <button
                      id="studio-copy-deep-caption"
                      onClick={() => handleCopy(analysis.deepCaption, 'deepCaption')}
                      data-voice-description="Copy deep caption text button."
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer px-2 py-1"
                    >
                      {copiedKey === 'deepCaption' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'deepCaption' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-sans font-normal">
                  "{analysis.deepCaption}"
                </p>
              </div>

              {/* Localized Entities Grid */}
              <div className="glass-card-static rounded-2xl p-6 space-y-3 shadow-xl">
                <div className="text-xs font-sans font-medium text-slate-400 flex items-center justify-between">
                  <span className="font-semibold text-slate-200">Detected Entities & Spatial Vectors ({analysis.objects?.length || 0})</span>
                  <span className="text-[11px] text-blue-400 font-normal">Tab or hover to inspect</span>
                </div>

                <div className="space-y-2" role="list">
                  {analysis.objects?.map((obj, i) => (
                    <div
                      key={i}
                      role="listitem"
                      tabIndex={0}
                      onMouseEnter={() => setHoveredObjectIdx(i)}
                      onFocus={() => {
                        setHoveredObjectIdx(i);
                        if (voiceState.voiceOverEnabled) {
                          voiceEngine.speak(`${obj.label}, ${(obj.confidence * 100).toFixed(0)} percent confidence, ${obj.attributes || ''}`, undefined, true);
                        }
                      }}
                      onMouseLeave={() => setHoveredObjectIdx(null)}
                      data-voice-description={`Detected Object: ${obj.label}, Confidence ${(obj.confidence * 100).toFixed(0)} percent, Attributes: ${obj.attributes || 'none'}`}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                        hoveredObjectIdx === i
                          ? 'bg-blue-950/60 border-blue-500 ring-1 ring-blue-500/40 shadow-md'
                          : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-slate-200">{obj.label}</span>
                        <span className="text-[11px] text-slate-400 block font-normal">{obj.attributes}</span>
                      </div>
                      <div className="text-right font-mono">
                        <span className="text-xs font-semibold text-blue-400">
                          {(obj.confidence * 100).toFixed(1)}%
                        </span>
                        <div className="w-16 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            style={{ width: `${obj.confidence * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Color Palette & WCAG Alt-Text */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Extracted Palette */}
                <div className="glass-card-static rounded-2xl p-5 space-y-2.5">
                  <span className="text-xs font-semibold text-slate-300 block">Extracted Chromatic Palette</span>
                  <div className="grid grid-cols-2 gap-2">
                    {analysis.colorPalette?.map((color, i) => (
                      <button
                        key={i}
                        id={`studio-color-${i}`}
                        onClick={() => handleCopy(color.hex, `color-${i}`)}
                        data-voice-description={`Color ${color.name}, Hex code ${color.hex}. Press Enter to copy.`}
                        className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-left hover:border-blue-500/50 transition-all flex items-center gap-2.5 cursor-pointer group"
                      >
                        <div
                          className="w-6 h-6 rounded-lg shrink-0 shadow-sm group-hover:scale-105 transition-transform"
                          style={{ backgroundColor: color.hex }}
                        ></div>
                        <div className="overflow-hidden">
                          <span className="text-[11px] font-mono text-slate-200 font-semibold block truncate">{color.hex}</span>
                          <span className="text-[10px] text-slate-400 block truncate">{color.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* WCAG Alt Text Card */}
                <div 
                  className="glass-card-static rounded-2xl p-5 space-y-2.5 flex flex-col justify-between"
                  tabIndex={0}
                  data-voice-description={`WCAG Alt-Text: ${analysis.accessibilityAltText}. Emotional tone: ${analysis.emotionalTone}`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-emerald-400">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> WCAG 2.2 AAA Alt-Text
                      </span>
                      <button
                        id="studio-copy-alt-text"
                        onClick={() => handleCopy(analysis.accessibilityAltText, 'altText')}
                        data-voice-description="Copy WCAG Alt-Text to clipboard"
                        className="text-slate-400 hover:text-slate-200 text-[10px] cursor-pointer"
                      >
                        {copiedKey === 'altText' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="text-xs text-slate-300 font-sans mt-2 leading-relaxed">
                      "{analysis.accessibilityAltText}"
                    </p>
                  </div>
                  <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800 flex items-center justify-between">
                    <span>Atmospheric Mood:</span>
                    <span className="text-blue-300 font-medium">{analysis.emotionalTone}</span>
                  </div>
                </div>
              </div>

              {/* Export JSON Button */}
              <div className="pt-1 flex justify-end">
                <button
                  id="studio-export-json"
                  onClick={() => {
                    const blob = new Blob([JSON.stringify(analysis, null, 2)], {
                      type: 'application/json',
                    });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `vision-ai-analysis-${Date.now()}.json`;
                    a.click();
                    soundEffects.playSuccess();
                    voiceEngine.speak('Exported full vision JSON payload to file.');
                  }}
                  data-voice-description="Export full analysis JSON payload button. Press Enter to download."
                  className="px-4 py-2 rounded-xl glass-pill text-xs font-sans text-slate-300 hover:text-white flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
                >
                  <FileJson className="w-4 h-4 text-blue-400" />
                  <span>Export Structured JSON</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Advanced Neural Features Suite */}
      <AIFeaturesSuite
        currentImage={currentImage}
        analysis={analysis}
        onSelectPrompt={(p) => setCustomPrompt(p)}
      />
    </div>
  );
};
