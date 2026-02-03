import { Project } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

/* ===============================
   CHAT BOT (Backend powered)
================================ */
export const sendMessageToGemini = async (message: string, sessionId: string): Promise<string> => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/ai/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, sessionId }),
      });
  
      if (!res.ok) throw new Error("Network response was not ok");
  
      const data = await res.json();
      
      // RECTIFIED: Extract the 'response' field from the backend JSON
      return data.response || "I'm sorry, I couldn't process that.";
    } catch (error) {
      console.error("Chat Service Error:", error);
      throw error;
    }
  };

/* ===============================
   PROJECT EXPLAINER (Backend)
================================ */
export const generateProjectExplanation = async (project: Project): Promise<string> => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/projects/project-explain`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectName: project.title, 
          techStack: project.tags.join(', '), 
          description: project.description,
          features: project.features || [],
          repoUrl: project.repoUrl,
          demoUrl: project.demoUrl,
        }),
      });
  
      if (!res.ok) {
         const errorData = await res.json().catch(() => ({}));
         throw new Error(errorData.message || "Server Error");
      }
  
      const data = await res.json();
      
      // RECTIFICATION: Ensure we return the specific 'explanation' string
      // If 'data' is the string itself, return data; otherwise, return data.explanation
      return typeof data === 'string' ? data : data.explanation || ""; 
    } catch (error) {
      console.error("AI Service Error:", error);
      return "Sorry, I couldn't generate a technical analysis at this time.";
    }
  };