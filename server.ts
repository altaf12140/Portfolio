import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory store for contact form submissions
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  timestamp: string;
}

const contactMessages: ContactMessage[] = [];

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Contact Form Endpoint
app.post("/api/contact", (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Name, email, and message are required." });
  }

  const newMessage: ContactMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    name,
    email,
    phone: phone || "Not provided",
    message,
    timestamp: new Date().toISOString(),
  };

  contactMessages.push(newMessage);

  return res.json({
    success: true,
    message: "Thank you for reaching out! Altaf will get back to you shortly.",
    contactId: newMessage.id,
  });
});

// Interactive AI Agent Assistant Route (Gemini powered)
app.post("/api/ai-agent", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Prompt string is required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Intelligent mock fallback if API key is not configured
      const lowerPrompt = prompt.toLowerCase();
      let responseText = "";

      if (lowerPrompt.includes("skill") || lowerPrompt.includes("stack") || lowerPrompt.includes("know")) {
        responseText = "Altaf Ahmed's primary tech stack includes Python, JavaScript, C++, SQL, React, Node.js, Express.js, MongoDB, MySQL, and specialized AI technologies like Agentic AI, Prompt Engineering, and Gemini/OpenAI API integration!";
      } else if (lowerPrompt.includes("education") || lowerPrompt.includes("degree") || lowerPrompt.includes("tmuc") || lowerPrompt.includes("mite")) {
        responseText = "Altaf is currently pursuing his Bachelor of Science in Computer Science (BSCS) at MITE TMUC. His coursework focuses heavily on Software Engineering, Data Structures, Backend Systems, and Artificial Intelligence.";
      } else if (lowerPrompt.includes("project") || lowerPrompt.includes("built") || lowerPrompt.includes("work")) {
        responseText = "Altaf has built key projects including an AI Chat Assistant, MERN Stack Portfolio Website, Authentication System with JWT, Task Management System, REST API Backend, and AI Automation Workflows.";
      } else if (lowerPrompt.includes("hire") || lowerPrompt.includes("contact") || lowerPrompt.includes("email") || lowerPrompt.includes("opportunity")) {
        responseText = "Altaf is actively seeking internship and junior software development roles in AI & Full Stack engineering! You can connect with him directly via the Contact section or email him at altafahmedpitafi7@gmail.com.";
      } else {
        responseText = `Hi there! I am Altaf's AI Agent Assistant. Altaf Ahmed is an ambitious BSCS student at MITE TMUC specializing in AI Agentic Development, Backend APIs, and Full Stack Web Development. Regarding "${prompt}": Altaf brings a strong commitment to clean code, AI automation, and continuous learning! How else can I assist your review?`;
      }

      return res.json({ reply: responseText, source: "agent_fallback" });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const systemInstruction = `You are Altaf's AI Agent Assistant — an interactive representative on Altaf Ahmed's professional portfolio website.
Altaf Ahmed is a BSCS Student at MITE TMUC specializing in AI Agentic Development, Full Stack Web Development (React, Node.js, Express, MongoDB, MySQL), Backend Systems, REST API Integration, and AI Automation.
Your goal is to answer recruiter, engineering manager, or visitor questions concisely, enthusiastically, and professionally. Highlight Altaf's technical problem-solving skills, projects (AI Chat Assistant, MERN Portfolio, JWT Auth System, Task Management, REST APIs, AI Automation), MITE TMUC education, and passion for building scalable software.
Keep answers well-structured, clear, friendly, and formatted with bullet points when listing skills or projects.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "I am Altaf's AI Assistant. Altaf Ahmed is ready to bring AI Agentic and Full Stack development expertise to your team!";

    return res.json({ reply, source: "gemini" });
  } catch (error: any) {
    console.error("AI Agent error:", error);
    return res.status(500).json({
      error: "Failed to generate AI response.",
      details: error.message || "Unknown error",
    });
  }
});

async function startServer() {
  // Vite middleware for development vs static production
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
