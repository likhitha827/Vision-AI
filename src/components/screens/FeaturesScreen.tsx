import React, { useState } from 'react';
import { 
  Layers, 
  Sparkles, 
  Cpu, 
  CheckCircle2, 
  XCircle, 
  Sliders, 
  Palette, 
  Eye, 
  ShieldAlert, 
  Zap, 
  Code2, 
  ArrowRight,
  Headphones,
  Volume2
} from 'lucide-react';
import { soundEffects } from '../../utils/audioSynth';
import { voiceEngine } from '../../utils/voiceEngine';
import { SAMPLE_IMAGES } from '../../data/mockData';
import { SCREEN_NARRATIONS } from '../../data/screenNarrations';

interface FeaturesScreenProps {
  onLaunchStudio: () => void;
}

export const FeaturesScreen: React.FC<FeaturesScreenProps> = ({ onLaunchStudio }) => {
  const [selectedSample, setSelectedSample] = useState(SAMPLE_IMAGES[0]);
  const [activeTab, setActiveTab] = useState<'compare' | 'objects' | 'palette' | 'accessibility'>('compare');

  const handleNarrateFeatures = () => {
    soundEffects.playSelect();
    const narration = SCREEN_NARRATIONS.features;
    const fullText = `${narration.title}. ${narration.summary} ${narration.keySections.join(' ')} ${narration.interactiveHints}`;
    voiceEngine.speak(fullText);
  };

  const handleTabChange = (tab: 'compare' | 'objects' | 'palette' | 'accessibility', label: string) => {
    soundEffects.playHover();
    setActiveTab(tab);
    voiceEngine.speak(`Switched to tab: ${label}`);
  };

  return (
    <div 
      className="w-full text-slate-100 space-y-12 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      role="main"
      aria-label="Multimodal Perception Capabilities Matrix"
    >
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
          <Layers className="w-3.5 h-3.5" />
          <span>Multimodal Perception Matrix</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Contextual Scene Deconstruction
        </h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Legacy classifiers output isolated keywords. Our multimodal engine synthesizes atmospheric optics, color temperatures, emotional tone, and fine spatial interactions.
        </p>

        {/* Audio Overview Trigger */}
        <div className="flex justify-center pt-2">
          <button
            id="features-btn-narrate"
            onClick={handleNarrateFeatures}
            data-voice-description="Narrate Features Matrix button. Press Enter to listen to a spoken guide of all computer vision capabilities."
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 border border-blue-500/40 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span>Spoken Feature Guide</span>
          </button>
        </div>
      </div>

      {/* Preset Archetype Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800 max-w-xl mx-auto">
        {SAMPLE_IMAGES.map((sample) => (
          <button
            key={sample.id}
            id={`features-sample-${sample.id}`}
            onClick={() => {
              soundEffects.playHover();
              setSelectedSample(sample);
              voiceEngine.speak(`Selected archetype: ${sample.title}`);
            }}
            data-voice-description={`Select archetype ${sample.category}: ${sample.title}`}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 cursor-pointer ${
              selectedSample.id === sample.id
                ? 'bg-blue-600 text-white font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <img src={sample.thumbnail} alt={sample.title} className="w-4 h-4 rounded object-cover" />
            <span>{sample.category}</span>
          </button>
        ))}
      </div>

      {/* Feature Deep Dive Container */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between px-6 py-3 bg-slate-950/80 border-b border-slate-800 text-xs font-medium gap-2">
          <div className="flex gap-1.5" role="tablist">
            <button
              id="tab-compare"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => handleTabChange('compare', 'Perception Comparison')}
              data-voice-description="Tab 1 of 4: Perception Comparison. Press Enter to view."
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                activeTab === 'compare'
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Perception Comparison
            </button>
            <button
              id="tab-objects"
              role="tab"
              aria-selected={activeTab === 'objects'}
              onClick={() => handleTabChange('objects', 'Spatial Bounding & Objects')}
              data-voice-description="Tab 2 of 4: Spatial Bounding and Objects. Press Enter to view."
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                activeTab === 'objects'
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Spatial Bounding & Objects
            </button>
            <button
              id="tab-palette"
              role="tab"
              aria-selected={activeTab === 'palette'}
              onClick={() => handleTabChange('palette', 'Chromatic Palette')}
              data-voice-description="Tab 3 of 4: Chromatic Palette. Press Enter to view."
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                activeTab === 'palette'
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Chromatic Palette
            </button>
            <button
              id="tab-accessibility"
              role="tab"
              aria-selected={activeTab === 'accessibility'}
              onClick={() => handleTabChange('accessibility', 'WCAG Alt-Text')}
              data-voice-description="Tab 4 of 4: WCAG Alt-Text Accessibility. Press Enter to view."
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                activeTab === 'accessibility'
                  ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              WCAG Alt-Text
            </button>
          </div>

          <span className="hidden sm:inline-block text-slate-400 text-xs font-mono">
            Model: Gemini 3.7 Flash
          </span>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Media Viewer */}
            <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950 aspect-[4/3] group">
              <img
                src={selectedSample.url}
                alt={selectedSample.defaultAnalysis.accessibilityAltText || selectedSample.title}
                className="w-full h-full object-cover"
              />

              {/* Bounding Boxes in Objects Tab */}
              {activeTab === 'objects' && (
                <div className="absolute inset-0 pointer-events-none p-4" aria-hidden="true">
                  {selectedSample.defaultAnalysis.objects.map((obj, i) => (
                    <div
                      key={i}
                      className="absolute border border-blue-400 rounded bg-blue-500/10 p-1 flex flex-col justify-between"
                      style={{
                        top: `${obj.boundingBox ? obj.boundingBox.ymin / 10 : 20 + i * 25}%`,
                        left: `${obj.boundingBox ? obj.boundingBox.xmin / 10 : 20 + i * 20}%`,
                        width: `${obj.boundingBox ? (obj.boundingBox.xmax - obj.boundingBox.xmin) / 10 : 40}%`,
                        height: `${obj.boundingBox ? (obj.boundingBox.ymax - obj.boundingBox.ymin) / 10 : 35}%`,
                      }}
                    >
                      <span className="bg-slate-900/90 text-blue-300 text-[10px] font-mono px-1.5 py-0.5 rounded border border-blue-500/30 self-start">
                        {obj.label} ({(obj.confidence * 100).toFixed(0)}%)
                      </span>
                      <span className="text-[9px] font-mono text-slate-300 self-end bg-slate-950/80 px-1 rounded">
                        {obj.attributes}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Mood Tag */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-slate-950/90 border border-slate-800 text-[11px] text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Mood: {selectedSample.defaultAnalysis.emotionalTone}</span>
              </div>
            </div>

            {/* Right: Inspection Tab Details */}
            <div className="lg:col-span-6 space-y-6">
              {activeTab === 'compare' && (
                <div className="space-y-4">
                  <div 
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                    tabIndex={0}
                    data-voice-description={`Legacy Naive Classifier comparison: ${selectedSample.defaultAnalysis.basicCaption}. Limitation: ${selectedSample.defaultAnalysis.comparison.basicDetail}`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-rose-400">
                      <XCircle className="w-4 h-4" />
                      <span>LEGACY NAIVE CLASSIFIER</span>
                    </div>
                    <p className="text-xs text-slate-300 font-mono italic">
                      "{selectedSample.defaultAnalysis.basicCaption}"
                    </p>
                    <p className="text-xs text-slate-400">
                      {selectedSample.defaultAnalysis.comparison.basicDetail}
                    </p>
                  </div>

                  <div 
                    className="p-4 rounded-xl bg-slate-950 border border-blue-500/40 space-y-2"
                    tabIndex={0}
                    data-voice-description={`Multimodal Deep Synthesis: ${selectedSample.defaultAnalysis.deepCaption}. Accuracy: ${selectedSample.defaultAnalysis.confidenceScore} percent. ${selectedSample.defaultAnalysis.comparison.multimodalPerception}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-semibold text-blue-400">
                        <CheckCircle2 className="w-4 h-4 text-blue-400" />
                        <span>MULTIMODAL DEEP SYNTHESIS</span>
                      </div>
                      <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
                        {selectedSample.defaultAnalysis.confidenceScore}% Accuracy
                      </span>
                    </div>
                    <p className="text-sm text-slate-100 font-sans leading-relaxed">
                      "{selectedSample.defaultAnalysis.deepCaption}"
                    </p>
                    <p className="text-xs text-slate-300">
                      {selectedSample.defaultAnalysis.comparison.multimodalPerception}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'objects' && (
                <div className="space-y-2.5">
                  <div className="text-xs font-medium text-slate-400 flex items-center justify-between">
                    <span>Detected Entities & Confidence</span>
                    <span className="text-slate-500">{selectedSample.defaultAnalysis.objects.length} Localized</span>
                  </div>
                  {selectedSample.defaultAnalysis.objects.map((obj, i) => (
                    <div
                      key={i}
                      tabIndex={0}
                      data-voice-description={`Entity: ${obj.label}, Confidence: ${(obj.confidence * 100).toFixed(0)} percent, Attributes: ${obj.attributes || 'none'}`}
                      className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between"
                    >
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold text-slate-200">{obj.label}</span>
                        <span className="text-[11px] text-slate-400 block">{obj.attributes}</span>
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
              )}

              {activeTab === 'palette' && (
                <div className="space-y-3">
                  <div className="text-xs font-medium text-slate-400">Extracted Chromatic Palette</div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {selectedSample.defaultAnalysis.colorPalette.map((color, i) => (
                      <div
                        key={i}
                        tabIndex={0}
                        data-voice-description={`Color ${color.name}, Hex ${color.hex}, Volume: ${color.percentage} percent`}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-center"
                      >
                        <div
                          className="w-full h-10 rounded shadow-sm"
                          style={{ backgroundColor: color.hex }}
                        ></div>
                        <div className="text-xs font-semibold text-slate-200">{color.name}</div>
                        <div className="text-[10px] font-mono text-blue-400">{color.hex}</div>
                        <div className="text-[10px] text-slate-500">{color.percentage}% volume</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'accessibility' && (
                <div className="space-y-4">
                  <div 
                    className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-2"
                    tabIndex={0}
                    data-voice-description={`WCAG 2.2 Level AAA Alt-Text: ${selectedSample.defaultAnalysis.accessibilityAltText}`}
                  >
                    <div className="flex items-center justify-between text-xs font-medium text-emerald-400">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> WCAG 2.2 Level AAA Compliant
                      </span>
                      <span className="text-[11px] text-slate-400">Screen-Reader Optimized</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed font-sans">
                      "{selectedSample.defaultAnalysis.accessibilityAltText}"
                    </p>
                  </div>

                  <div className="text-xs text-slate-400 space-y-1.5">
                    <span className="font-medium text-slate-400">Technical Metric Tags:</span>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedSample.defaultAnalysis.technicalTags.map((tag, i) => (
                        <span
                          key={i}
                          tabIndex={0}
                          data-voice-description={`Tag: ${tag}`}
                          className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs text-slate-300 font-mono"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Action Button */}
              <div className="pt-2">
                <button
                  id="features-btn-test-in-studio"
                  onClick={() => {
                    soundEffects.playSelect();
                    onLaunchStudio();
                  }}
                  data-voice-description="Analyze your own image in Studio button. Press Enter to open Studio."
                  className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Analyze Your Own Image in Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
