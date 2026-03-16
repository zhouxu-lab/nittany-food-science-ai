import Anthropic from "@anthropic-ai/sdk";
import { retrieveRelevantChunks } from "@/lib/knowledgeBase";
import { buildSystemPrompt } from "@/lib/systemPrompt";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(request) {
  try {
    const { messages, studentProfile } = await request.json();

    if (!process.env.ANTHROPIC_API_KEY) {
      return Response.json(
        { error: "ANTHROPIC_API_KEY not configured. Please add it to your .env.local file." },
        { status: 500 }
      );
    }

    // Get the latest user message for retrieval
    const lastUserMessage = messages.filter((m) => m.role === "user").pop();
    const query = lastUserMessage?.content || "";

    // Retrieve relevant knowledge base chunks
    const relevantChunks = retrieveRelevantChunks(query, studentProfile);

    // Build system prompt with context
    const systemPrompt = buildSystemPrompt(studentProfile, relevantChunks);

    // Call Claude
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      system: systemPrompt,
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    });

    const assistantMessage = response.content[0].text;

    return Response.json({
      message: assistantMessage,
      sources: relevantChunks.map((c) => ({
        title: c.title,
        source: c.source,
      })),
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return Response.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
