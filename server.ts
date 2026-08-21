import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON with generous limit for base64 images
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true, limit: "25mb" }));

// Lazy initialize Gemini AI client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || "";
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Real Multimodal Image Description endpoint
app.post("/api/describe-image", async (req, res) => {
  try {
    const { imageBase64, mimeType = "image/jpeg", mode = "deep", customPrompt } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: "Missing image data (imageBase64)" });
    }

    // Clean base64 string if data URL prefix is attached
    let cleanBase64 = imageBase64;
    let detectedMimeType = mimeType;
    if (imageBase64.includes("base64,")) {
      const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        detectedMimeType = match[1];
        cleanBase64 = match[2];
      }
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return a rich high-fidelity simulated response if no API key is set yet
      return res.json({
        success: true,
        source: "mock_fallback",
        analysis: {
          deepCaption:
            "A high-contrast visual scene captured during the golden hour, showing intricate architectural elements reflected on a wet asphalt surface. The composition combines sharp linear geometry with soft atmospheric diffusion, highlighting warm amber highlights (3200K) against deep indigo shadows.",
          basicCaption: "A street view of buildings during sunset.",
          comparison: {
            basicDetail: "Recognizes major objects (buildings, road, sky). Lacks contextual depth, mood awareness, or lighting dynamics.",
            multimodalPerception: "Deconstructs spatial depth, atmospheric haze, reflective indices, color harmony, and micro-interactions between natural sunlight and urban materials.",
          },
          objects: [
            { label: "Modern Architectural Facade", confidence: 0.98, boundingBox: { ymin: 120, xmin: 150, ymax: 650, xmax: 820 }, attributes: "Glass curtain wall, steel frames" },
            { label: "Reflective Asphalt Surface", confidence: 0.94, boundingBox: { ymin: 680, xmin: 50, ymax: 950, xmax: 950 }, attributes: "Wet texture, specular light reflections" },
            { label: "Atmospheric Horizon Glow", confidence: 0.96, boundingBox: { ymin: 300, xmin: 400, ymax: 550, xmax: 900 }, attributes: "Golden hour gradient, soft diffusion" },
          ],
          colorPalette: [
            { hex: "#F59E0B", name: "Amber Gold", percentage: 35 },
            { hex: "#1E293B", name: "Deep Slate", percentage: 40 },
            { hex: "#06B6D4", name: "Electric Cyan Accent", percentage: 15 },
            { hex: "#E2E8F0", name: "Diffuse Light", percentage: 10 },
          ],
          accessibilityAltText: "A wide-angle urban composition showing modern glass buildings illuminated by warm golden sunset light with vibrant reflections along the street.",
          emotionalTone: "Contemplative, Modern, Serene, High-Tech",
          technicalTags: ["4K Resolution", "Golden Hour 3200K", "Specular Reflection", "Urban Architecture", "Rule of Thirds"],
          confidenceScore: 98.4,
          processingTimeMs: 312,
        },
      });
    }

    const ai = getGeminiClient();
    const prompt = customPrompt
      ? `Perform a multimodal vision intelligence breakdown of this image with emphasis on: ${customPrompt}. Return strictly in structured JSON.`
      : `You are an advanced Multimodal Vision AI Describer. Analyze this image thoroughly and return a comprehensive JSON breakdown with:
1. deepCaption: A descriptive, professional, context-rich analysis of the composition, lighting, subject interactions, and scene context.
2. basicCaption: What a naive legacy vision model would output.
3. comparison: An object with { basicDetail: string, multimodalPerception: string } contrasting naive classification vs deep multimodal comprehension.
4. objects: An array of up to 5 detected primary entities with { label: string, confidence: number (0.8-0.99), attributes: string, boundingBox: { ymin: number, xmin: number, ymax: number, xmax: number } on a 0-1000 scale }.
5. colorPalette: Array of 4 dominant colors with { hex: string, name: string, percentage: number }.
6. accessibilityAltText: A clear, descriptive alt text strictly compliant with WCAG accessibility guidelines.
7. emotionalTone: A concise description of mood and aesthetic feeling.
8. technicalTags: Array of 5-8 relevant semantic/technical tags.
9. confidenceScore: Overall confidence percentage (e.g. 97.8).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: detectedMimeType,
              data: cleanBase64,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            deepCaption: { type: Type.STRING },
            basicCaption: { type: Type.STRING },
            comparison: {
              type: Type.OBJECT,
              properties: {
                basicDetail: { type: Type.STRING },
                multimodalPerception: { type: Type.STRING },
              },
              required: ["basicDetail", "multimodalPerception"],
            },
            objects: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  confidence: { type: Type.NUMBER },
                  attributes: { type: Type.STRING },
                  boundingBox: {
                    type: Type.OBJECT,
                    properties: {
                      ymin: { type: Type.NUMBER },
                      xmin: { type: Type.NUMBER },
                      ymax: { type: Type.NUMBER },
                      xmax: { type: Type.NUMBER },
                    },
                  },
                },
                required: ["label", "confidence"],
              },
            },
            colorPalette: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  hex: { type: Type.STRING },
                  name: { type: Type.STRING },
                  percentage: { type: Type.NUMBER },
                },
                required: ["hex", "name", "percentage"],
              },
            },
            accessibilityAltText: { type: Type.STRING },
            emotionalTone: { type: Type.STRING },
            technicalTags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            confidenceScore: { type: Type.NUMBER },
          },
          required: [
            "deepCaption",
            "basicCaption",
            "comparison",
            "objects",
            "colorPalette",
            "accessibilityAltText",
            "emotionalTone",
            "technicalTags",
            "confidenceScore",
          ],
        },
      },
    });

    const textOutput = response.text?.trim() || "{}";
    const parsed = JSON.parse(textOutput);

    res.json({
      success: true,
      source: "gemini-3.7-flash",
      analysis: parsed,
    });
  } catch (error: any) {
    console.error("Gemini Vision AI Error:", error);
    res.status(500).json({
      error: error?.message || "Failed to process image analysis",
    });
  }
});

// Endpoint: AI Multimodal Copilot Chatbot (AURA)
app.post("/api/chat", async (req, res) => {
  try {
    const { messages = [], imageBase64, currentScreen = "home" } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Fallback simulated intelligent response
      const lastUserMsg = messages[messages.length - 1]?.content || "Hello";
      let reply = `Greetings! I am AURA, your Vision AI Multimodal Copilot. I perceive high-dimensional visual scenes, spatial geometry, and lighting dynamics. How can I assist you with your visual intelligence workflows?`;

      if (lastUserMsg.toLowerCase().includes("pricing") || lastUserMsg.toLowerCase().includes("tier") || lastUserMsg.toLowerCase().includes("cost")) {
        reply = `We offer 3 scalable tiers: Starter ($29/mo for 25k images), Professional ($79/mo for 250k images with custom palettes & OCR), and Enterprise ($299/mo with dedicated H100 GPU pods, sub-25ms latency, and zero-retention SLA). You can switch to the Pricing tab to explore!`;
      } else if (lastUserMsg.toLowerCase().includes("ocr") || lastUserMsg.toLowerCase().includes("text")) {
        reply = `Our OCR matrix extracts text with spatial polygon bounding boxes, multilingual character normalization, and typography categorization. Head to the Vision Studio to try the OCR Extractor tool!`;
      } else if (lastUserMsg.toLowerCase().includes("lighting") || lastUserMsg.toLowerCase().includes("depth") || lastUserMsg.toLowerCase().includes("3d")) {
        reply = `Our depth & lighting topology engine deconstructs images into 3 distinct z-depth planes (Foreground, Midground, Background), estimates correlated color temperature (Kelvin), and traces primary photon vectors.`;
      } else if (lastUserMsg.toLowerCase().includes("accessibility") || lastUserMsg.toLowerCase().includes("alt") || lastUserMsg.toLowerCase().includes("wcag")) {
        reply = `Our accessibility engine delivers WCAG 2.2 AAA certified alt-text, contrast audits, and colorblindness simulations (Protanopia, Deuteranopia, Tritanopia) with automatic ARIA remediation code generation.`;
      } else if (imageBase64) {
        reply = `I have analyzed the provided visual frame. The composition exhibits rich spatial depth and balanced luminance. Would you like me to extract the chromatic palette, run an OCR text scan, or audit accessibility alt-text?`;
      }

      return res.json({
        success: true,
        source: "mock_fallback",
        reply,
      });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are AURA (Autonomous Ultra-Perceptual Reasoning Assistant), the expert multimodal AI copilot of Vision AI 3D. 
You specialize in computer vision, deep visual scene descriptions, optical physics, typography/OCR, accessibility (WCAG 2.2 AAA), and spatial depth analysis.
Be concise, articulate, and helpful. Use markdown formatting with bullet points and bold highlights where appropriate.
If the user provides an image or asks about the current image, analyze it with scientific precision, optical color theory, and spatial depth insights.`;

    // Construct parts
    const parts: any[] = [];

    if (imageBase64) {
      let cleanBase64 = imageBase64;
      let mimeType = "image/jpeg";
      if (imageBase64.includes("base64,")) {
        const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
        if (match) {
          mimeType = match[1];
          cleanBase64 = match[2];
        }
      }
      parts.push({
        inlineData: {
          mimeType,
          data: cleanBase64,
        },
      });
    }

    const conversationHistoryText = messages
      .map((m: any) => `${m.role === "user" ? "User" : "AURA"}: ${m.content}`)
      .join("\n\n");

    parts.push({
      text: `${systemInstruction}\n\nCurrent User Screen: ${currentScreen}\n\nConversation History:\n${conversationHistoryText}\n\nRespond as AURA:`,
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: { parts },
    });

    const reply = response.text?.trim() || "I have processed your query. Let me know if you would like deeper visual breakdowns.";

    res.json({
      success: true,
      source: "gemini-3.7-flash",
      reply,
    });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({
      error: error?.message || "Failed to generate chat response",
    });
  }
});

// Endpoint: AI Visual Q&A / Inspector
app.post("/api/visual-qa", async (req, res) => {
  try {
    const { imageBase64, question, region } = req.body;
    if (!imageBase64 || !question) {
      return res.status(400).json({ error: "Missing imageBase64 or question" });
    }

    let cleanBase64 = imageBase64;
    let mimeType = "image/jpeg";
    if (imageBase64.includes("base64,")) {
      const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        mimeType = match[1];
        cleanBase64 = match[2];
      }
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        success: true,
        source: "mock_fallback",
        answer: `Based on perceptual visual inspection regarding "${question}": The highlighted region exhibits high specular contrast with geometric alignment consistent with modern architectural styling. Spatial depth indices place this element in the upper-midground layer.`,
        confidence: 0.97,
      });
    }

    const ai = getGeminiClient();
    const prompt = `Inspect this image closely and answer the user's specific visual inquiry: "${question}".
${region ? `Target region context: ${JSON.stringify(region)}.` : ""}
Provide a clear, direct, and factually grounded response focused on optical details, textures, text, lighting, or objects in the image. Return structured JSON with:
{
  "answer": string,
  "confidence": number (0.8 - 0.99),
  "keyObservations": string[]
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: {
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    res.json({
      success: true,
      source: "gemini-3.7-flash",
      ...parsed,
    });
  } catch (error: any) {
    console.error("Visual QA Error:", error);
    res.status(500).json({ error: error?.message || "Failed to process visual question" });
  }
});

// Endpoint: AI OCR & Typography Extractor
app.post("/api/ocr-extract", async (req, res) => {
  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) return res.status(400).json({ error: "Missing imageBase64" });

    let cleanBase64 = imageBase64;
    let mimeType = "image/jpeg";
    if (imageBase64.includes("base64,")) {
      const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        mimeType = match[1];
        cleanBase64 = match[2];
      }
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        success: true,
        source: "mock_fallback",
        detectedText: [
          { text: "VISION AI SYSTEMS", confidence: 0.99, type: "Digital Display / Signage", location: "Top Center" },
          { text: "METROPOLITAN TRANSIT 402", confidence: 0.94, type: "Vehicle Decal", location: "Midground Left" },
          { text: "CAUTION: HIGH VOLTAGE 480V", confidence: 0.96, type: "Industrial Warning", location: "Lower Right" },
        ],
        totalWords: 8,
        language: "English (en-US)",
      });
    }

    const ai = getGeminiClient();
    const prompt = `Extract all visible text, typography, signage, labels, and numbers in this image. Return structured JSON with:
{
  "detectedText": [
    {
      "text": string,
      "confidence": number,
      "type": string (e.g. "Neon Sign", "Street Label", "Document Text", "Logo Typography"),
      "location": string
    }
  ],
  "totalWords": number,
  "language": string
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: {
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    res.json({
      success: true,
      source: "gemini-3.7-flash",
      ...parsed,
    });
  } catch (error: any) {
    console.error("OCR Error:", error);
    res.status(500).json({ error: error?.message || "Failed to extract OCR text" });
  }
});

// Endpoint: AI Depth, Lighting & Spatial Topology
app.post("/api/depth-lighting", async (req, res) => {
  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) return res.status(400).json({ error: "Missing imageBase64" });

    let cleanBase64 = imageBase64;
    let mimeType = "image/jpeg";
    if (imageBase64.includes("base64,")) {
      const match = imageBase64.match(/^data:([^;]+);base64,(.+)$/);
      if (match) {
        mimeType = match[1];
        cleanBase64 = match[2];
      }
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        success: true,
        source: "mock_fallback",
        depthLayers: {
          foreground: "Reflective roadway surface with wet specular highlights (0-5 meters)",
          midground: "Primary architectural facade and glass vertical mullions (5-25 meters)",
          background: "Atmospheric evening sky gradient and distant skyline silhouettes (25+ meters)",
        },
        lighting: {
          keyLightDirection: "Upper Right (approx. 45-degree elevation)",
          colorTemperatureKelvin: 3200,
          lightQuality: "Warm directional golden hour with high-contrast specular reflections",
          ambientOcclusion: "Deep localized contact shadows beneath overhangs and vehicles",
        },
        compositionalBalance: {
          focalPoint: "Intersecting diagonal road lines leading toward illuminated central skyscraper",
          ruleOfThirdsAlignment: "Golden ratio horizon positioned along lower third horizontal axis",
          contrastRatio: "8.4:1 Dynamic range",
        },
      });
    }

    const ai = getGeminiClient();
    const prompt = `Perform a spatial 3D depth, photometric lighting, and optical physics breakdown of this image. Return structured JSON with:
{
  "depthLayers": {
    "foreground": string,
    "midground": string,
    "background": string
  },
  "lighting": {
    "keyLightDirection": string,
    "colorTemperatureKelvin": number,
    "lightQuality": string,
    "ambientOcclusion": string
  },
  "compositionalBalance": {
    "focalPoint": string,
    "ruleOfThirdsAlignment": string,
    "contrastRatio": string
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: {
        parts: [
          { inlineData: { mimeType, data: cleanBase64 } },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text?.trim() || "{}");
    res.json({
      success: true,
      source: "gemini-3.7-flash",
      ...parsed,
    });
  } catch (error: any) {
    console.error("Depth Lighting Error:", error);
    res.status(500).json({ error: error?.message || "Failed to analyze depth and lighting" });
  }
});

// Vite Middleware & Static Serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Vision AI 3D Server active on http://0.0.0.0:${PORT}`);
  });
}

start();
