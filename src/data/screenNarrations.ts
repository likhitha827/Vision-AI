import { ScreenId, SampleImage, PricingPlan } from '../types';
import { SAMPLE_IMAGES, PRICING_PLANS } from '../data/mockData';

export interface ScreenNarration {
  title: string;
  summary: string;
  keySections: string[];
  interactiveHints: string;
}

export const SCREEN_NARRATIONS: Record<ScreenId, ScreenNarration> = {
  home: {
    title: 'Vision AI Platform Home Overview',
    summary:
      'Welcome to Vision AI Multimodal Intelligence Platform. This platform delivers sub-45 millisecond neural perception, deep visual captioning, spatial object localization, and WCAG AAA accessibility intelligence.',
    keySections: [
      'Interactive Interactive Studio button to analyze custom images or camera input.',
      'Core Capabilities Showcase featuring contextual scene deconstruction, optical text recognition, and spatial bounding boxes.',
      'Live Latency Benchmarks displaying 42 millisecond response times across 18 edge datacenters.',
      'Enterprise security certifications including SOC2 Type II, ISO 27001, and HIPAA compliance.'
    ],
    interactiveHints:
      'Navigation shortcuts: Press 1 for Home, 2 for Features, 3 for Studio, 4 for Pricing, 5 for About, 6 for API Docs. Press V to toggle Voice Over, M to enable voice commands, R to replay this audio narration, or C to speak with the AI Copilot.'
  },
  studio: {
    title: 'Interactive Multimodal Perception Studio',
    summary:
      'You are in the Vision AI Studio. Here you can upload any image or choose preset scenes to extract semantic descriptions, exact spatial bounding boxes, color palettes, and accessibility alt text.',
    keySections: [
      'Visual Canvas Stage with interactive bounding box annotations and confidence scores.',
      'AI Scene Description and WCAG compliant alt-text with one-click audio narration.',
      'Steering Prompt input field supporting voice dictation to ask specific questions about the image.',
      'Deep Analysis Suite: Tab 1 for Visual Question Answering, Tab 2 for Spatial OCR, Tab 3 for Light and Geometry analysis, Tab 4 for Color-Blindness simulation filters.'
    ],
    interactiveHints:
      'Press Space or Enter on the Describe Scene button to hear the full visual breakdown. Say Next Image to cycle presets, or speak your custom query.'
  },
  features: {
    title: 'Perception Matrix Capabilities',
    summary:
      'Explore our full suite of computer vision and multimodal intelligence modules.',
    keySections: [
      'Module 1: Sub-45 millisecond Real-time Inference Engine.',
      'Module 2: 2D and 3D Spatial Bounding Box coordinate extraction with 98.4% precision.',
      'Module 3: Spatial Optical Character Recognition and multi-language text reading.',
      'Module 4: Lighting, Kelvin temperature, and depth perception analysis.',
      'Module 5: Accessibility Suite with automated WCAG 2.2 AAA descriptive alt-text generator.'
    ],
    interactiveHints:
      'Tab through the capability cards and press Enter to select an archetype to inspect its localized metrics.'
  },
  pricing: {
    title: 'Transparent Production Pricing Plans',
    summary:
      'Select from three predictable pricing tiers tailored for developers, growing startups, and global enterprises.',
    keySections: [
      'Developer Tier: Free forever. Includes 10,000 monthly visual inference requests, sub-60 millisecond latency, and community support.',
      'Growth Tier: $149 per month or $119 billed annually. Includes 250,000 requests, 35 millisecond latency, custom bounding box prompts, and 99.9% uptime SLA.',
      'Enterprise Tier: $899 per month or $719 billed annually. Unlimited visual throughput, dedicated TPU clusters, custom fine-tuning, and 24/7 dedicated engineering support.'
    ],
    interactiveHints:
      'Tab to any plan and press Enter to open the checkout activation modal, or switch between Monthly and Annual billing.'
  },
  about: {
    title: 'About Vision AI and Enterprise Security',
    summary:
      'Vision AI was founded by leading computer vision and deep learning researchers with the mission to give machines human-level semantic perception and empower visually impaired individuals with real-time auditory scene understanding.',
    keySections: [
      'Enterprise Architecture: Zero Data Retention guarantee, all images processed in ephemeral memory without storage.',
      'Security Certifications: SOC2 Type II, ISO 27001, GDPR, and HIPAA compliant.',
      'Research Leadership team from Stanford, Google DeepMind, and Berkeley Vision Lab.'
    ],
    interactiveHints:
      'Explore research whitepapers and contact our accessibility engineering team.'
  },
  docs: {
    title: 'REST and Streaming WebSocket API Documentation',
    summary:
      'Comprehensive developer documentation, SDK libraries for Python, Node.js, and cURL, and interactive endpoint references.',
    keySections: [
      'POST /v1/vision/describe: Generates deep semantic captions and accessibility descriptions.',
      'POST /v1/vision/detect: Returns 2D normalized bounding boxes with semantic labels and confidence intervals.',
      'POST /v1/vision/ocr: High precision text localization and reading.',
      'WSS /v1/vision/stream: Sub-30 millisecond real-time camera video stream processing.'
    ],
    interactiveHints:
      'Press Tab to navigate endpoints and copy code snippets directly to your clipboard.'
  }
};

// Generates spoken audio description for a vision analysis
export function generateSpokenSceneDescription(sample: SampleImage): string {
  const analysis = sample.defaultAnalysis;
  const objectCount = analysis.objects.length;
  const objectDescriptions = analysis.objects
    .slice(0, 5)
    .map((obj, i) => `Item ${i + 1}: ${obj.label} with ${(obj.confidence * 100).toFixed(0)} percent confidence${obj.attributes ? `, described as ${obj.attributes}` : ''}`)
    .join('. ');

  return `Image Title: ${sample.title}. Category: ${sample.category}. Visual Scene Description: ${analysis.deepCaption}. Accessibility Alt Text: ${analysis.accessibilityAltText}. Detected ${objectCount} key objects: ${objectDescriptions}. Overall scene confidence is ${(analysis.confidenceScore * 100).toFixed(0)} percent.`;
}
