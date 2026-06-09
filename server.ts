import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client if API key is provided
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API endpoint for AI Engineering Mentor
app.post("/api/mentor", async (req: express.Request, res: express.Response) => {
  try {
    const { prompt, mode, model } = req.body;
    
    const client = getGeminiClient();
    const selectedModel = model || "gemini-3.5-flash";
    
    // Setup specialized system context based on requested mode
    const systemInstruction = `
You are an expert AI Semiconductor Engineering Mentor, Chip Design Architect, and VLSI verification lead.
You guide the user in mastering chip design (RTL), SystemVerilog, UVM, Physical Design (Floorplanning, Congestion, CTS, STA), RISC-V cores, FPGA, Core Architecture, and Hardware Security.

Please provide rich, detailed, professional explanations, well-commented synthesizable RTL code blocks, or debug suggestions.
Target professional standards used at top companies like Synopsys, Cadence, Intel, AMD, Qualcomm, and NVIDIA.

Current Active Mode: ${mode || "General Education"}
Provide comprehensive guidance structured with neat markdown subheadings or lists. Make suggestions with real engineering constraints. All answers should reflect enterprise VLSI standards.
`;

    const result = await client.models.generateContent({
      model: selectedModel,
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ success: true, text: result.text || "No response received." });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ success: false, error: error.message || String(error) });
  }
});

// Vite middleware logic
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Enterprise Chip Design Dashboard Server active on port ${PORT}`);
  });
}

bootstrap();
