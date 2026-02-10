import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateNotificationContent = async (context: string, lastMessage?: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        You are roleplaying as a close friend or partner texting the user on Instagram. 
        Your goal is to send a short, natural, slightly clingy but cute notification message.
        
        Context for this message: ${context}
        ${lastMessage ? `The last thing sent was: "${lastMessage}". Don't repeat it.` : ''}

        Rules:
        1. Keep it very short (under 15 words).
        2. Use lowercase mostly, maybe one emoji.
        3. Sound human, casual, maybe a bit bored or missing the user.
        4. If the context is a specific reminder (like reading a book), make it sound like YOU are reminding them, not a robot.
        
        Output ONLY the message text.
      `,
    });

    return response.text || "hey, where are u?";
  } catch (error) {
    console.error("Gemini generation error:", error);
    return "sent a message";
  }
};
