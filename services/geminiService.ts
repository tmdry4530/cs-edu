import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getExplanation = async (topic: string, contextData: string): Promise<string> => {
  if (!apiKey) return "API 키가 설정되지 않았습니다.";

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      You are a Senior Technical Writer for a world-class engineering blog (like Stripe Engineering or Ethereum Foundation).
      Your goal is to explain the concept of '${topic}' to a junior developer based on the current visual context: "${contextData}".

      [Guidelines]
      - **Tone**: Professional, insightful, yet accessible. Avoid overly childish metaphors.
      - **Structure**:
        1. **The "Why"**: Why does this matter in a real system? (e.g., performance, consistency)
        2. **The "How"**: Briefly explain the mechanism shown in the visualizer.
      - **Format**: Concise Markdown (max 300 characters).
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [{ text: prompt }] },
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "설명을 생성할 수 없습니다.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI 서비스 연결 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
  }
};

export const getLectureContent = async (level: string, topic: string): Promise<string> => {
  if (!apiKey) return "### ⚠️ API 키가 설정되지 않았습니다.\n\n`process.env.API_KEY`를 확인하거나, 설정에서 키를 올바르게 입력했는지 확인해주세요.";

  try {
    const model = 'gemini-3-flash-preview';
    const prompt = `
      You are the Lead Editor for a high-end Computer Science visual blog (similar to 'EthViz' or 'Explained from First Principles').
      Write a deep-dive technical article about: **${topic}** (${level}).

      ### Target Audience
      - Smart beginners to Junior Engineers who want to understand "under the hood".

      ### Article Structure & Style
      1.  **Title & Hook**: Start with a compelling insight. Why is this concept fundamental?
      2.  **Mental Model**: Explain the abstract concept using a crystal-clear analogy or logic.
      3.  **Technical Deep Dive**:
          - Go deep into the mechanics (e.g., Memory layout, CPU cycles, Network handshakes).
          - Use technical terminology correctly but explain it immediately.
      4.  **Real-World Engineering**:
          - Where is this used in production? (e.g., "Redis uses this for...", "React uses this for...")
          - Common pitfalls or performance implications.
      5.  **Code Snippet**: A minimal, elegant code example (Python, JS, or C) demonstrating the core logic.

      ### Formatting Rules
      - Use **Standard Markdown**.
      - Use **Callouts** (e.g., > 💡 **Insight:**) for key takeaways.
      - Keep paragraphs short and punchy.
      - Total length: ~1500 words.
      - Language: **Korean (한국어)**, but use English for standard technical terms (e.g., "Garbage Collection", "Thread Safe").
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [{ text: prompt }] },
      config: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 4096, // Increased for longer articles
      }
    });

    if (response.text) {
        return response.text;
    } else {
        console.warn("Empty response from Gemini API");
        return "### ⚠️ 강의 생성 실패\n\nAI 모델로부터 응답을 받지 못했습니다. 네트워크 상태를 확인하거나 잠시 후 다시 시도해주세요.";
    }
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return `### ⚠️ 에러 발생\n\n강의 생성 중 문제가 발생했습니다.\n\n\`Error: ${error.message || 'Unknown error'}\`\n\n잠시 후 다시 시도해주세요.`;
  }
};
