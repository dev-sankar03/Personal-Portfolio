import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import type { ChatMessage } from "@/types";
import { systemPrompt } from "@/lib/assistant-context";
import { fallbackAnswer } from "@/lib/fallback-answer";
import { checkRateLimit, clientKeyFrom } from "@/lib/rate-limit";

const MAX_MESSAGES = 10;
const MAX_CHARS = 500;
const DEFAULT_MODEL = "claude-opus-5-5";

/** Signals to the client which engine answered, so the UI can label it honestly. */
const SOURCE_HEADER = "x-assistant-source";

function isValidMessage(value: unknown): value is ChatMessage {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    (candidate.role === "user" || candidate.role === "assistant") &&
    typeof candidate.content === "string" &&
    candidate.content.trim().length > 0 &&
    candidate.content.length <= MAX_CHARS
  );
}

function textStream(text: string, source: string) {
  return new Response(
    new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(text));
        controller.close();
      },
    }),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        [SOURCE_HEADER]: source,
      },
    },
  );
}

export async function POST(request: Request) {
  // 1. Rate limit before any parsing work.
  const limit = checkRateLimit(clientKeyFrom(request.headers));
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error:
          "That's a lot of questions in a short window. Give it a few minutes, or email Sankar directly.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(limit.retryAfterSeconds),
          "Cache-Control": "no-store",
        },
      },
    );
  }

  // 2. Validate the shape strictly.
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Expected a JSON body." }, { status: 400 });
  }

  const messages = (body as { messages?: unknown })?.messages;

  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > MAX_MESSAGES ||
    !messages.every(isValidMessage)
  ) {
    return NextResponse.json(
      {
        error: `Send between 1 and ${MAX_MESSAGES} messages, each under ${MAX_CHARS} characters, with role "user" or "assistant".`,
      },
      { status: 400 },
    );
  }

  const conversation = messages as ChatMessage[];
  const lastUserMessage =
    [...conversation].reverse().find((message) => message.role === "user")?.content ?? "";

  // 3. No key configured: answer from the keyword matcher over the same data.
  if (!process.env.ANTHROPIC_API_KEY) {
    return textStream(fallbackAnswer(lastUserMessage), "fallback");
  }

  // 4. Stream the model's answer, keeping the key server-side.
  try {
    const client = new Anthropic();

    const stream = client.beta.messages.stream({
      model: process.env.ANTHROPIC_MODEL ?? DEFAULT_MODEL,
      // Answers are two to five sentences by design; the system prompt says so.
      max_tokens: 1024,
      system: systemPrompt,
      output_config: { effort: "low" },
      // If a safety classifier declines, the API retries on a fallback model
      // inside the same call rather than returning nothing.
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      messages: conversation.map((message) => ({
        role: message.role,
        content: message.content,
      })),
    });

    const encoder = new TextEncoder();

    const body = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }

          const final = await stream.finalMessage();
          if (final.stop_reason === "refusal") {
            controller.enqueue(
              encoder.encode(
                "I can't answer that one. Ask me about Sankar's experience, stack or projects instead.",
              ),
            );
          }
          controller.close();
        } catch {
          // Mid-stream failure: finish with the grounded fallback rather than
          // leaving the visitor with a half-sentence.
          controller.enqueue(encoder.encode(`\n\n${fallbackAnswer(lastUserMessage)}`));
          controller.close();
        }
      },
      cancel() {
        stream.abort();
      },
    });

    return new Response(body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        [SOURCE_HEADER]: "model",
      },
    });
  } catch (error) {
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("[assistant] invalid ANTHROPIC_API_KEY");
    } else if (error instanceof Anthropic.RateLimitError) {
      console.error("[assistant] upstream rate limit");
    } else if (error instanceof Anthropic.APIError) {
      console.error(`[assistant] upstream error ${error.status}`);
    } else {
      console.error("[assistant] unexpected failure", error);
    }

    return textStream(fallbackAnswer(lastUserMessage), "fallback");
  }
}
