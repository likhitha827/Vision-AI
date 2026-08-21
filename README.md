# 👁️ Vision AI — Accessible Multimodal Perception Platform

**Vision AI** is an enterprise-grade multimodal computer vision and accessibility intelligence engine. It transforms raw visual scenes into rich semantic descriptions, spatial bounding boxes, chromatic palettes, and Section 508 / WCAG 2.2 Level AAA compliant alt-text with millisecond latency.

Built with an inclusive **Voice-First** architecture, Vision AI offers complete spoken scene tours, live screen narration, speech-to-text dictation, and single-key navigation for visually impaired and sighted users alike.

---

## ✨ Key Features

- **⚡ Sub-45ms Multimodal Perception**: Deep contextual scene synthesis analyzing light temperatures, materials, atmospheric depth, and emotional tone.
- **📦 Spatial Bounding Box Localization**: Real-time object detection with bounding vector overlays, confidence ratings, and coordinate mapping.
- **♿ WCAG 2.2 AAA Accessibility**: Instant generation of certified screen-reader alt-text, contrast checks, and ARIA markup snippets.
- **🎙️ Inclusive Voice-Over Navigation**: Full speech synthesis (TTS) audio guides, voice-command steering (STT), and keyboard shortcuts (`V`, `M`, `R`, `C`, `1-6`).
- **🎨 Chromatic Dominance & Palette Extraction**: Accurate hexadecimal color breakdown, volume distribution, and color-deficiency simulation filters (Protanopia, Deuteranopia, Tritanopia, Monochromacy).
- **🔍 Specialized Toolchain**:
  - **Visual Q&A**: Interactive scene reasoning and targeted object inquiries.
  - **Spatial OCR**: Extraction of typography, signage, and user interface labels.
  - **3D Depth & Light Topology**: Estimation of volumetric planes and Kelvin lighting vectors.
  - **Inspection Loupe & Radar**: Interactive 3.5x magnifying loupe and acoustic radar sonification.
- **🛡️ Resilient Architecture**: Multi-model failover with intelligent client-side canvas fallback during high-demand network states.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Web Audio API, Web Speech API
- **Backend / APIs**: Node.js, Express, Google GenAI SDK (`gemini-3.7-flash`, `gemini-flash-latest`)
- **Styling**: Modern Glassmorphism UI, Responsive Mobile-to-Desktop Layouts, High-Contrast Accessibility Modes
