import React, { useState } from 'react';
import { 
  Terminal, 
  Code2, 
  Copy, 
  Check, 
  Play, 
  Sparkles, 
  Zap, 
  ExternalLink, 
  CheckCircle2, 
  Server,
  Headphones
} from 'lucide-react';
import { soundEffects } from '../../utils/audioSynth';
import { voiceEngine } from '../../utils/voiceEngine';
import { SCREEN_NARRATIONS } from '../../data/screenNarrations';

export const DocsScreen: React.FC = () => {
  const [activeLang, setActiveLang] = useState<'curl' | 'node' | 'python'>('curl');
  const [copied, setCopied] = useState(false);
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [testing, setTesting] = useState(false);

  const codeSnippets = {
    curl: `curl -X POST https://api.visionai-multimodal.io/v1/describe \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "image_url": "https://images.unsplash.com/photo-1514565131-fce0801e5785",
    "mode": "deep_multimodal",
    "extract_palette": true,
    "detect_objects": true,
    "wcag_alt_text": true
  }'`,
    node: `import { VisionAI } from '@visionai/multimodal-sdk';

const client = new VisionAI({ apiKey: process.env.VISION_AI_KEY });

const result = await client.describe({
  imageUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785',
  mode: 'deep_multimodal',
  detectObjects: true,
  wcagAltText: true,
});

console.log(result.deepCaption);
console.log(result.objects);`,
    python: `from visionai import MultimodalClient

client = MultimodalClient(api_key="YOUR_API_KEY")

response = client.describe(
    image_url="https://images.unsplash.com/photo-1514565131-fce0801e5785",
    mode="deep_multimodal",
    detect_objects=True,
    wcag_alt_text=True
)

print(f"Caption: {response.deep_caption}")
print(f"Confidence: {response.confidence_score}%")`,
  };

  const handleNarrateDocs = () => {
    soundEffects.playSelect();
    const narration = SCREEN_NARRATIONS.docs;
    const fullText = `${narration.title}. ${narration.summary} ${narration.keySections.join(' ')} ${narration.interactiveHints}`;
    voiceEngine.speak(fullText);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeLang]);
    setCopied(true);
    soundEffects.playHover();
    voiceEngine.speak(`Copied ${activeLang} SDK snippet to clipboard.`);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTestAPI = () => {
    setTesting(true);
    soundEffects.playScan();
    voiceEngine.speak('Executing test multimodal API payload against live sandbox endpoint.');
    setTimeout(() => {
      setTesting(false);
      soundEffects.playSuccess();
      const mockResult = {
        status: 200,
        latency_ms: 41.2,
        model: "gemini-3.7-flash",
        data: {
          deep_caption: "Metropolitan twilight landscape showing high-contrast linear glass towers illuminated with warm 2800K interior accents reflecting onto rain-slicked roadway.",
          confidence: 0.991,
          objects_count: 3,
          wcag_compliance: "AAA",
          color_dominance: ["#0F172A", "#3B82F6", "#F59E0B"]
        }
      };
      setTestResponse(JSON.stringify(mockResult, null, 2));
      voiceEngine.speak('Test call completed successfully with HTTP 200 and 41.2 millisecond latency.');
    }, 500);
  };

  return (
    <div 
      className="w-full text-slate-100 space-y-12 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      role="main"
      aria-label="Developer Documentation & SDKs"
    >
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
          <Terminal className="w-3.5 h-3.5" />
          <span>Developer Documentation & SDKs</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Developer API & Integration
        </h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Embed deep semantic visual cognition and automated WCAG alt-text generation in your applications with straightforward REST endpoints and client SDKs.
        </p>

        {/* Audio Overview Trigger */}
        <div className="flex justify-center pt-2">
          <button
            id="docs-btn-narrate"
            onClick={handleNarrateDocs}
            data-voice-description="Narrate Developer Documentation button. Press Enter to listen to a spoken guide of the SDKs and API endpoints."
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 border border-blue-500/40 text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
          >
            <Headphones className="w-4 h-4 text-blue-400" />
            <span>Spoken API Guide</span>
          </button>
        </div>
      </div>

      {/* Code Sandbox Playground */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
        {/* Sandbox Bar */}
        <div className="flex flex-wrap items-center justify-between px-5 py-3 bg-slate-950/80 border-b border-slate-800 text-xs font-mono gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span>
            <span className="text-slate-600 ml-2">|</span>
            <span className="text-slate-300 font-sans font-medium">Interactive Endpoint Runner</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Selectors */}
            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => {
                  soundEffects.playHover();
                  setActiveLang('curl');
                  voiceEngine.speak('Switched code example to cURL.');
                }}
                data-voice-description="Switch code example to cURL"
                className={`px-3 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                  activeLang === 'curl' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                cURL
              </button>
              <button
                onClick={() => {
                  soundEffects.playHover();
                  setActiveLang('node');
                  voiceEngine.speak('Switched code example to Node.js TypeScript.');
                }}
                data-voice-description="Switch code example to Node.js TypeScript"
                className={`px-3 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                  activeLang === 'node' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Node.js / TS
              </button>
              <button
                onClick={() => {
                  soundEffects.playHover();
                  setActiveLang('python');
                  voiceEngine.speak('Switched code example to Python.');
                }}
                data-voice-description="Switch code example to Python"
                className={`px-3 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                  activeLang === 'python' ? 'bg-blue-600 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Python
              </button>
            </div>

            <button
              onClick={handleCopy}
              data-voice-description="Copy code snippet to clipboard button"
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Code Content & Execution Results */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className="lg:col-span-7 p-6 bg-slate-950 font-mono text-xs text-slate-300 overflow-x-auto border-b lg:border-b-0 lg:border-r border-slate-800">
            <pre className="leading-relaxed whitespace-pre-wrap">{codeSnippets[activeLang]}</pre>
          </div>

          <div className="lg:col-span-5 p-6 bg-slate-900/90 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300 font-mono">Response Payload (JSON)</span>
                <span className="text-emerald-400 font-mono text-[11px]">HTTP 200 OK</span>
              </div>

              <div 
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 min-h-[160px] overflow-auto"
                tabIndex={0}
                data-voice-description={testResponse ? `Response payload JSON with deep caption and status 200` : `Ready to execute mock API request`}
              >
                {testing ? (
                  <div className="flex items-center justify-center h-32 text-blue-400 gap-2 font-sans">
                    <Zap className="w-4 h-4 animate-spin" />
                    <span>Executing pipeline across inference cluster...</span>
                  </div>
                ) : testResponse ? (
                  <pre className="leading-relaxed">{testResponse}</pre>
                ) : (
                  <div className="text-slate-500 italic flex items-center justify-center h-32 font-sans text-center">
                    Click "Run Live Sandbox Test" below to simulate an API request.
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={handleTestAPI}
              disabled={testing}
              data-voice-description="Run Live Sandbox Test button. Press Enter to simulate an API request."
              className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>{testing ? 'Processing Inference...' : 'Run Live Sandbox Test'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Integration Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2"
          tabIndex={0}
          data-voice-description="Step 1: Generate API Key. Obtain your bearer token in the developer dashboard."
        >
          <span className="text-xs font-mono text-blue-400 font-semibold">STEP 01</span>
          <h3 className="text-base font-bold text-white">Generate API Key</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-normal">
            Obtain your cryptographic bearer token in the developer console with configurable rate limits.
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2"
          tabIndex={0}
          data-voice-description="Step 2: Dispatch Payload. Send base64 image or publicly reachable HTTPS URL."
        >
          <span className="text-xs font-mono text-indigo-400 font-semibold">STEP 02</span>
          <h3 className="text-base font-bold text-white">Dispatch Payload</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-normal">
            Send raw byte streams, base64 strings, or CDN links directly to the `/v1/describe` endpoint.
          </p>
        </div>

        <div 
          className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2"
          tabIndex={0}
          data-voice-description="Step 3: Receive Deep Semantics. Ingest bounding boxes, WCAG alt-text, and color arrays."
        >
          <span className="text-xs font-mono text-emerald-400 font-semibold">STEP 03</span>
          <h3 className="text-base font-bold text-white">Receive Deep Semantics</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-normal">
            Ingest bounding boxes, WCAG AAA alt-text strings, and emotional classifications with 45ms median TTFT.
          </p>
        </div>
      </div>
    </div>
  );
};
