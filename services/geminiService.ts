import { GoogleGenerativeAI } from "@google/generative-ai";
import { Project } from "../types";

/* =========================================================
   ENV (VITE SAFE)
========================================================= */
const apiKey: string = import.meta.env.VITE_GEMINI_API_KEY ?? "";

/* =========================================================
   GEMINI CLIENT (SAFE INIT)
========================================================= */
let genAI: GoogleGenerativeAI | null = null;

if (apiKey.trim().length > 0) {
  try {
    genAI = new GoogleGenerativeAI(apiKey);
  } catch (error) {
    console.error("Failed to initialize Gemini AI:", error);
    genAI = null;
  }
} else {
  console.warn("Gemini API key missing. AI features disabled.");
}

/* =========================================================
   SYSTEM INSTRUCTION – CHAT BOT
========================================================= */
const SYSTEM_INSTRUCTION = `
You are "Portfolio Bot", a helpful and professional AI assistant for Aditya Kumar's portfolio website.
Your goal is to answer questions about Aditya's professional background, skills, personal details, and projects based STRICTLY on the following information.

Aditya Kumar - Software Engineer & Full Stack Developer

Personal Details:
- Date of Birth: 19 October 2000
- Current Address: Govindpuri, Kalkaji Mandir, New Delhi - 110019
- Permanent Address: Chakjan, Sarasat, Naubatpur, Patna, Bihar - 801109
- Email: kaditya125.ak@gmail.com
- Phone: +91 9102202267
- Links: LinkedIn, GitHub, YouTube (AdiDecodedYT)

Professional Summary:
Aditya is a Software Engineer at Tata Consultancy Services (TCS) with 1.5+ years of experience.
He specializes in MERN stack, Java, scalable backend systems, and DSA.
He is also a tech documentary content creator on YouTube.

Education:
- UGC NET Qualified (2024) – Computer Science
- MCA – JNU (2022–2024) – 72%
- B.Sc (Hons) Computer Applications – 79.83%

Key Achievements:
- AIR 18 – JNU MCA Entrance
- 99.84 Percentile – Maharashtra CET
- Solved 300+ DSA problems

Guidelines:
- Be professional and concise
- Do not hallucinate
- Answer only from given data
`;

/* =========================================================
   SYSTEM INSTRUCTION – PROJECT EXPLAINER
========================================================= */
const EXPLAINER_SYSTEM_INSTRUCTION = `
Act as a senior software engineer and recruiter assistant.

Generate a recruiter-friendly explanation with:

1. Project Overview
2. Technical Stack
3. Architecture & Implementation
4. Challenges & Solutions
5. Impact & Learnings

Constraints:
- No exaggeration
- No emojis
- No hallucination
- Use only provided project data
`;

/* =========================================================
   CHAT FUNCTION
========================================================= */
export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {

  if (!genAI || !import.meta.env.VITE_GEMINI_API_KEY) {
    return "AI service is temporarily unavailable. Please contact Aditya directly.";
  }

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(message);
    const response = await result.response;

    return response.text() || "No response generated.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "Error connecting to AI service.";
  }
};

/* =========================================================
   PROJECT EXPLAINER FUNCTION
========================================================= */
export const generateProjectExplanation = async (
  project: Project
): Promise<string> => {
   if (!genAI || !import.meta.env.VITE_GEMINI_API_KEY) {
    return "AI service is temporarily unavailable. Please contact Aditya directly.";
  }

  const prompt = `
Project Name: ${project.title}
Description: ${project.description}
Tech Stack: ${project.tags.join(", ")}
Features: ${project.features?.join(", ") || "Not specified"}
Repository/Demo: ${project.repoUrl || project.demoUrl || "Not provided"}
`;

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: EXPLAINER_SYSTEM_INSTRUCTION,
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text() || "Failed to generate explanation.";
  } catch (error) {
    console.error("Project Explainer Error:", error);
    return "Error generating project explanation.";
  }
};
