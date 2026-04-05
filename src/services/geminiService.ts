export interface PronunciationResult {
  score: number;
  feedback: string;
  tips: string[];
  transcription: string;
}

export const analyzePronunciation = async (
  targetWord: string,
  audioBase64: string,
  mimeType: string
): Promise<PronunciationResult> => {
  try {
    const prompt = `Analyze the pronunciation of the English word "${targetWord}" in this audio. 
    Provide a score from 0 to 100 based on accuracy and clarity. 
    Identify specific errors (like vowel sounds, consonants, or stress). 
    Give 2-3 simple tips for improvement suitable for a primary school student. 
    Return the result in JSON format. Return ONLY the JSON object, no markdown formatting.`;

    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt,
        audioBase64,
        audioMimeType: mimeType,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to analyze pronunciation");
    }

    const data = await response.json();
    
    // Clean up potential markdown if the model ignored the "no markdown" instruction
    let text = data.text || "{}";
    if (text.includes('```json')) {
      text = text.split('```json')[1].split('```')[0].trim();
    } else if (text.includes('```')) {
      text = text.split('```')[1].split('```')[0].trim();
    }

    const result = JSON.parse(text);
    return result as PronunciationResult;
  } catch (error) {
    console.error("Error analyzing pronunciation:", error);
    throw new Error("Could not analyze pronunciation. Please try again.");
  }
};
