import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const form = await req.json();
    const presentation = form["presentation"];
    const struggles = form["struggles"];
    const environment = form["environment"];
    const medication = form["medication"];
    const triedSupports = form["triedSupports"];
    const goal = form["goal"];
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert ADHD coach. Generate: (1) Task breakdown with micro-steps and time estimates, (2) Body doubling pairing suggestion, (3) Environmental setup tips, (4) Dopamine-friendly reward system, (5) 5-minute start rule script, (6) Time blindness countermeasures, (7) ADHD-friendly scheduling principles, (8) Scripts for explaining ADHD to others. Format as markdown.";

    const userPrompt = [
      presentation ? `adhd presentation: ${presentation}` : "",
      struggles ? `main struggles: ${struggles}` : "",
      environment ? `typical environment: ${environment}` : "",
      medication ? `medication status: ${medication}` : "",
      triedSupports ? `support types tried: ${triedSupports}` : "",
      goal ? `goal for today / week: ${goal}` : "",
    ].filter(Boolean).join("\n");

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 1200,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (err: unknown) {
    console.error("Generation error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
