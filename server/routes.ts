import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Text Generation API
  app.post("/api/text/generate", async (req: Request, res: Response) => {
    try {
      const { prompt, model = "gpt2", temperature = 0.7, maxTokens = 256, userId, tone = "creative" } = req.body;

      if (!prompt || !userId) {
        return res.status(400).json({ error: "Missing prompt or userId" });
      }

      // Create text generation record
      const textGen = await storage.createTextGeneration(userId, {
        prompt,
        model,
        temperature: Number(temperature),
        maxTokens: Number(maxTokens),
      });

      // Simulate text generation (in production, call HuggingFace API or similar)
      setTimeout(async () => {
        const mockGeneratedText = prompt;

        await storage.updateTextGeneration(textGen.id, {
          generatedText: mockGeneratedText,
          status: "completed",
        });
      }, 2000);

      res.json({
        id: textGen.id,
        status: "processing",
        message: "Text generation started",
      });
    } catch (error) {
      console.error("Text generation error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  // Get text generation result
  app.get("/api/text/generate/:id", async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      const textGen = await storage.getTextGeneration(id);

      if (!textGen) {
        return res.status(404).json({ error: "Not found" });
      }

      res.json(textGen);
    } catch (error) {
      console.error("Get text generation error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get user's text generation history
  app.get("/api/text/history/:userId", async (req: Request, res: Response) => {
    try {
      const userId = String(req.params.userId);
      const generations = await storage.getUserTextGenerations(userId);
      res.json(generations);
    } catch (error) {
      console.error("Get text history error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Text-to-Speech API
  app.post("/api/audio/generate", async (req: Request, res: Response) => {
    try {
      const {
        inputText,
        voice = "alloy",
        speed = 1,
        model = "tts-1",
        userId,
      } = req.body;

      if (!inputText || !userId) {
        console.error("Missing inputText or userId. Body:", req.body);
        return res.status(400).json({ error: "Missing inputText or userId" });
      }

      // Voice Mapping System (Windows SAPI Voices)
      const voice_profiles: Record<string, string> = {
        "alloy": "Microsoft David Desktop",
        "echo": "Microsoft David Desktop",
        "nova": "Microsoft Zira Desktop",
        "onyx": "Microsoft David Desktop",
        "shimmer": "Microsoft Zira Desktop"
      };

      const targetVoice = voice_profiles[voice] || "Microsoft David Desktop";
      console.log(`[TTS] Request received: voice=${voice} (target=${targetVoice}), userId=${userId}`);

      // Create audio generation record
      const audioGen = await storage.createAudioGeneration(userId, {
        inputText,
        voice,
        speed: Number(speed),
        model,
      });

      // Execute Real Backend TTS via PowerShell (Windows Specific)
      const { exec } = await import("child_process");
      const path = await import("path");
      const fs = await import("fs");

      const fileName = `${audioGen.id}.wav`;
      const publicDir = path.join(process.cwd(), "client", "public", "generated-audio");
      const filePath = path.join(publicDir, fileName);

      // Ensure directory exists
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }

      // PowerShell command to generate speech
      // Using a dedicated script file to avoid escaping issues
      const scriptPath = path.join(process.cwd(), "synthesize.ps1");
      const psRate = Math.floor((Number(speed) - 1) * 10);

      // We use a temporary file for the text to avoid command line limits
      const textFile = path.join(publicDir, `${audioGen.id}.txt`);
      fs.writeFileSync(textFile, inputText);

      const psCommand = `powershell.exe -ExecutionPolicy Bypass -File "${scriptPath}" -TextPath "${textFile}" -Voice "${targetVoice}" -OutPath "${filePath}" -Rate ${psRate}`;
      console.log(`[TTS] Executing: ${psCommand}`);

      exec(psCommand, async (error, stdout, stderr) => {
        if (stdout) console.log(`[TTS] stdout: ${stdout}`);
        if (stderr) console.error(`[TTS] stderr: ${stderr}`);

        // Cleanup text file
        try { if (fs.existsSync(textFile)) fs.unlinkSync(textFile); } catch (e) { }

        if (error || !fs.existsSync(filePath) || fs.statSync(filePath).size === 0) {
          console.error(`[TTS] Synthesis Failed. Error: ${error}. File exists: ${fs.existsSync(filePath)}`);
          await storage.updateAudioGeneration(audioGen.id, {
            status: "failed",
          });
          return;
        }

        const audioUrl = `/generated-audio/${fileName}`;
        const mockDuration = `${(inputText.length / 5) * 0.6}`;

        await storage.updateAudioGeneration(audioGen.id, {
          audioUrl,
          duration: mockDuration,
          status: "completed",
        });

        console.log(`[TTS] Synthesis Success! Generated: ${audioUrl}`);
      });

      res.json({
        id: audioGen.id,
        status: "processing",
        message: "Audio generation started",
      });
    } catch (error) {
      console.error("Audio generation error:", error);
      res.status(500).json({ error: error instanceof Error ? error.message : "Internal server error" });
    }
  });

  // Get audio generation result
  app.get("/api/audio/generate/:id", async (req: Request, res: Response) => {
    try {
      const id = String(req.params.id);
      console.log(`Getting audio generation: ${id}`);
      const audioGen = await storage.getAudioGeneration(id);

      if (!audioGen) {
        console.warn(`Audio generation not found: ${id}`);
        return res.status(404).json({ error: "Not found" });
      }

      res.json(audioGen);
    } catch (error) {
      console.error("Get audio generation error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Get user's audio generation history
  app.get("/api/audio/history/:userId", async (req: Request, res: Response) => {
    try {
      const userId = String(req.params.userId);
      const generations = await storage.getUserAudioGenerations(userId);
      res.json(generations);
    } catch (error) {
      console.error("Get audio history error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Client-side log ingestion for remote debugging
  app.post("/api/client/log", async (req: Request, res: Response) => {
    try {
      const { level = "info", message = "", meta = {}, ts } = req.body || {};
      // Print to server console for capture
      const time = ts || new Date().toISOString();
      console.log(`[client-${level}] ${time} -`, message, meta || "");
      res.status(204).end();
    } catch (error) {
      console.error("Client log ingestion error:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  return httpServer;
}
