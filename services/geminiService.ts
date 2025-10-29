
import { GoogleGenAI, Type } from "@google/genai";
import { Ancestor } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ancestorSchema = {
  type: Type.OBJECT,
  properties: {
    ancestorName: {
      type: Type.STRING,
      description: "先祖の名前",
    },
    title: {
      type: Type.STRING,
      description: "肩書き（例：常勝無敗の将軍、森の哲学者）",
    },
    description: {
      type: Type.STRING,
      description: "あなたとの繋がりの面白い説明（150文字程度）",
    },
    personality: {
      type: Type.STRING,
      description: "先祖から受け継いだ性格や特徴",
    },
    fortune: {
      type: Type.STRING,
      description: "今後の運勢やアドバイス",
    },
  },
  required: ["ancestorName", "title", "description", "personality", "fortune"],
};

export const findMyAncestor = async (name: string): Promise<Ancestor> => {
  try {
    const prompt = `
      あなたは、入力された名前からその人の前世や先祖をユーモラスに占う専門家です。
      以下の制約に従って、「${name}」さんの先祖を一人考え、JSON形式で出力してください。

      # 制約
      - 先祖は日本の有名な武将、将軍、歴史上の人物、あるいは動物にしてください。
      - 動物の場合は、面白い肩書きをつけてください（例：「森の賢者、哲学するタヌキ」）。
      - 結果は必ずユニークで、面白く、少し大げさなものにしてください。
      - 性格や運勢についても軽く触れてください。
      - 出力は必ず指定されたJSONスキーマに従ってください。
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: ancestorSchema,
        temperature: 0.9,
      },
    });

    const jsonString = response.text.trim();
    const ancestorData = JSON.parse(jsonString) as Ancestor;

    return ancestorData;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("先祖の特定中にエラーが発生しました。もう一度お試しください。");
  }
};
