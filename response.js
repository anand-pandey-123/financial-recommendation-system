import { getCurrentContext, messageContext } from "./utils/helper.js";
import { ApiError, GoogleGenAI } from "@google/genai";
import { config } from "dotenv";
import { ruleValidation } from "./utils/ruleValidation.js";
import { SYSTEM_PROMPT } from "./utils/prompts.js";
config();

const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateResponse(messageList) {
  try {
    const response = await gemini.models.generateContent({
      model: "gemini-2.5-flash",
      contents: messageList,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.8,
        // topP: 1,
        // topK: 40,
        candidateCount: 1,
        maxOutputTokens: 2048,
        //   stopSequences: ["\n\n"],
        responseMimeType: "application/json",
      },
    });
    return response?.candidates?.[0].content?.parts?.[0].text;
  } catch (error) {
    if (error instanceof ApiError) {
      console.log(error.message);
      return;
    }
    console.log("Error in generateResponse: ", error);
  }
}

export async function financialRecommendation(userData, userId) {
  try {
    const messageList = getCurrentContext({
      userId,
      message: userData,
      currentRole: "user",
    });

    console.log(messageList);

    const insights = ruleValidation(userData);

    const prompt = `Analyze the following financial information and generate personalized budget optimization recommendations.
                    User Financial Data (JSON):
                    ${JSON.stringify(userData)}
                    Rule-Based Insights:
                    ${JSON.stringify(insights)}
          

                    OUTPUT FORMAT:
                    Return ONLY valid JSON in the following structure:
                    the JSON should have the following keys:
                    - recommendation: what the user should do
                    - explanation: why this is suggested (reference numbers)
                    - impact: how it helps the user's financial health
                    - priority: HIGH, MEDIUM, or LOW
`;

    const finalResponse = await generateResponse(prompt);

    const parsedData = JSON.parse(finalResponse);

    // console.log(finalResponse);
    // console.log(JSON.parse(finalResponse));

    messageList.push({
      role: "assistant",
      parts: [{ text: parsedData }],
    });

    console.log(messageList);

    messageContext[userId] = messageList;

    return parsedData;
  } catch (error) {
    if (error.message) {
      throw new Error(error.message);
    }

    console.log("Error in financialRecommendation: ", error);
  }
}
