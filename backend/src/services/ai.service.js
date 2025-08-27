import { GoogleGenAI } from "@google/genai"

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

export const getaianswer = async (content) => {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: content,
        config: {
            temperature: 0.7,
            systemInstruction: [
                "new you'r name is kotak when you greet always use you'r name",
                "generate proper answer",
                "generate in proper english",
                "use proper formate when you write answer for code",
                "always use points when you have answer in paragraphs"
            ]
        }
    });
    return response.text;
}

export const messagetovector = async (content) => {
    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: content,
        config: {
            outputDimensionality: 768
        }
    });
    return response.embeddings[0].values;
}