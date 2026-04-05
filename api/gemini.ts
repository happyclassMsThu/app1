import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { prompt, audioBase64, audioMimeType } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const contents = [
      {
        role: "user",
        parts: [
          { text: prompt },
          ...(audioBase64 ? [{
            inlineData: {
              data: audioBase64,
              mimeType: audioMimeType || "audio/webm",
            },
          }] : []),
        ],
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
      // Note: responseMimeType and responseSchema are not supported for gemini-2.5-flash (nano banana)
    });

    // The model might return markdown JSON blocks, we should ideally clean it up
    // but the user said "Return { text: string } as JSON".
    // Gemini SDK's response.text handles basic extraction.
    return res.status(200).json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ error: error.message || "Internal Server Error" });
  }
}
