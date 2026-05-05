import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function remixRecipe(recipeTitle: string, remixType: string) {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is not configured. Returning fallback remix.");
    return {
      title: "API Key Missing Remix",
      modifications: "Please configure your GEMINI_API_KEY to use the remix feature.",
      newIngredients: ["API Key"],
      chefTip: "Check your .env file."
    };
  }

  const prompt = `You are a creative chef. I have a recipe for "${recipeTitle}". 
  Please provide a "${remixType}" version of this recipe.
  Return a JSON object with:
  - title: A new fun name for the remix.
  - modifications: A short string explaining what changed.
  - newIngredients: An array of 3-5 key ingredients that were added/changed.
  - chefTip: A "pro tip" for this version.
  Keep it concise and fun.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error('Gemini remix error:', error);
    return null;
  }
}

export async function askChef(question: string, context: string) {
  if (!process.env.GEMINI_API_KEY) {
    return "I cannot assist you right now as the GEMINI_API_KEY is not configured in the .env file.";
  }

  const prompt = `You are an expert chef assistant. The user is cooking "${context}". 
  Answer their question concisely and helpfully: "${question}"`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    return "I'm a bit busy in the kitchen right now, but I'll get back to you!";
  }
}

export async function generateRecipe(prompt: string) {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("GEMINI_API_KEY is not configured. Returning fallback recipe.");
    return {
      id: "fallback-" + Math.random().toString(36).substr(2, 9),
      title: "API Key Missing",
      description: "Please configure your GEMINI_API_KEY in the .env file to generate real recipes.",
      image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
      prepTime: 0,
      calories: 0,
      difficulty: "Easy",
      mood: "Quick Fix",
      tags: ["error"],
      ingredients: [{ name: "API Key", amount: "1", unit: "string", icon: "Zap" }],
      steps: [{ title: "Configure App", instruction: "Add your Gemini API key to .env file and restart the server." }]
    };
  }

  const systemPrompt = `You are an expert chef and culinary creator. 
  Create a unique recipe based on the following request: "${prompt}".
  Return a JSON object adhering exactly to this structure (do not include markdown wrapping like \`\`\`json):
  {
    "id": "A unique string ID (e.g., 'rec-' + random letters)",
    "title": "Creative recipe title",
    "description": "A poetic, short 2-sentence description of the dish",
    "image": "",
    "prepTime": <number in minutes>,
    "calories": <number>,
    "difficulty": "Easy" | "Medium" | "Chef Mode",
    "mood": "Zen Flow" | "Power Lunch" | "Cheat Day" | "Quick Fix" | "Adventurous",
    "tags": ["tag1", "tag2", "tag3"],
    "ingredients": [
      { "name": "ingredient name", "amount": "quantity", "unit": "unit", "icon": "one of: Soup, Wheat, Egg, Leaf, Zap, Utensils, Flame, Sun, Citrus, Sparkles" }
    ],
    "steps": [
      { "title": "Step Title", "instruction": "Clear instruction", "duration": <optional number in minutes>, "isCritical": <optional boolean> }
    ]
  }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const parsed = JSON.parse(response.text || '{}');

    // Inject a dynamic, generated image using pollinations.ai based on the recipe title
    if (parsed.title) {
      const encodedTitle = encodeURIComponent(parsed.title + " food photography high quality 4k");
      parsed.image = `https://image.pollinations.ai/prompt/${encodedTitle}?width=800&height=800&nologo=true`;
    }

    return parsed;
  } catch (error) {
    console.error('Gemini generate recipe error:', error);
    return null;
  }
}
