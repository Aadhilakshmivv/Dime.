const GEMINI_API_KEY = "YOUR_API_KEY_HERE";
const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";

export const parseSplittingPrompt = async (userInput) => {
  const prompt = `
    You are a financial assistant for an app called 'Dime'. 
    Extract the total amount, the category, and the list of friends to split with from this text: "${userInput}".
    Respond ONLY with a JSON object in this format: 
    {"amount": number, "category": "string", "friends": ["string", "string"]}
  `;

  try {
    const response = await fetch(`${API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    const textResponse = data.candidates[0].content.parts[0].text;
    
    // Clean and parse the JSON response
    const cleanedJson = textResponse.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanedJson);
  } catch (error) {
    console.error("AI Parsing failed:", error);
    return null;
  }
};