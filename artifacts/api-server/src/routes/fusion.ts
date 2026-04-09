import { Router } from "express";
import { db, fusionDishesTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { GenerateFusionBody } from "@workspace/api-zod";
import OpenAI from "openai";

const router = Router();

function getOpenAIClient(): OpenAI {
  return new OpenAI({
    baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
    apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  });
}

router.post("/generate", async (req, res): Promise<void> => {
  const parsed = GenerateFusionBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid request body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { cuisine1, cuisine2, dishName1, dishName2 } = parsed.data;

  const prompt = `You are a creative chef specializing in fusion cuisine. Create a unique fusion dish that combines ${cuisine1} and ${cuisine2} cuisine.
${dishName1 ? `The ${cuisine1} inspiration dish is: ${dishName1}.` : ""}
${dishName2 ? `The ${cuisine2} inspiration dish is: ${dishName2}.` : ""}

Respond with a JSON object in this exact format:
{
  "name": "Creative dish name",
  "description": "2-3 sentence description of the fusion concept",
  "ingredients": ["ingredient 1 with quantity", "ingredient 2 with quantity", ...],
  "instructions": "Step-by-step cooking instructions as a single paragraph or numbered list",
  "tips": "Chef tips and serving suggestions"
}

Be creative and make it sound delicious!`;

  try {
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      res.status(500).json({ error: "No response from AI" });
      return;
    }

    const generated = JSON.parse(content) as {
      name: string;
      description: string;
      ingredients: string[];
      instructions: string;
      tips: string;
    };

    const [dish] = await db
      .insert(fusionDishesTable)
      .values({
        name: generated.name,
        description: generated.description,
        cuisine1,
        cuisine2,
        ingredients: JSON.stringify(generated.ingredients),
        instructions: generated.instructions,
        tips: generated.tips,
      })
      .returning();

    res.json({
      ...dish,
      ingredients: JSON.parse(dish.ingredients) as string[],
    });
  } catch (error) {
    req.log.error({ error }, "Failed to generate fusion dish");
    res.status(500).json({ error: "Failed to generate fusion dish" });
  }
});

router.get("/history", async (req, res): Promise<void> => {
  const dishes = await db
    .select()
    .from(fusionDishesTable)
    .orderBy(desc(fusionDishesTable.createdAt));

  const parsed = dishes.map((d) => ({
    ...d,
    ingredients: JSON.parse(d.ingredients) as string[],
  }));

  res.json(parsed);
});

export default router;
