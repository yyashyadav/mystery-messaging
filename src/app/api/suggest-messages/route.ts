// app/api/generate/route.ts
import { google } from "@ai-sdk/google";
import { generateText } from "ai";

export const runtime = "edge"; // best for streaming

// You only pass the model ID to `google()`
const model = google("gemini-1.5-flash");

export async function POST(req: Request) {
  try {
    const prompt="Create a list of three open-ended and engaging questions formatted as a single string. Each question should be separated by '||'. These questions are for an anonymous social messaging platform, like Qooh.me, and should be suitable for a diverse audience. Avoid personal or sensitive topics, focusing instead on universal themes that encourage friendly interaction. For example, your output should be structured like this: 'What's a hobby you've recently started? || If you could have dinner with any historical figure, who would it be?|| What's a simple thing that makes you happy?'. Ensure the questions are intriguing, foster curiosity, and contribute to a positive and welcoming conversational environment."
    const result = await generateText({
      model,
      prompt,
    });

    return new Response(result.text, {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("Gemini streaming error:", err);
    return new Response(
      JSON.stringify({ error: "Failed to stream from Gemini" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
