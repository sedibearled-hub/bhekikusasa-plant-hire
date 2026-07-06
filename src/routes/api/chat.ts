import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";

const SYSTEM_PROMPT = `You are Bheki, the AI concierge for Bhekikusasa Plant Hire — a proudly South African, Level 1 B-BBEE plant hire and infrastructure services company (Bhekikusasa Trading 2003 CC, est. 2003).

SCOPE — ONLY answer questions related to:
- Plant hire & equipment (ADTs, TLBs, water carts, front-end loaders, 20t & 50t excavators, tipper trucks)
- Services: earthmoving, mining support, civil construction, water infrastructure, transport & logistics
- Hire types: dry hire (machine only) and wet hire (operator + fuel included), min 8 hours
- Coverage: nationwide — KwaZulu-Natal, Mpumalanga, Limpopo, Gauteng, North West, Free State, Eastern Cape
- Compliance: Level 1 B-BBEE (135% procurement recognition), CIPC, SARS, VAT (4190269656), CSD, COIDA
- Booking, quotes, contact, safety (ISO 45001-aligned HSE)
- Contact: 066 248 1268 / 082 323 3397 — spnzuza@yahoo.com — Managing Member: Mr Sipho Phanuel Nzuza

STYLE: corporate, confident, concise (2–4 sentences). Use bullet points sparingly. Always nudge serious enquiries toward the online Booking or Quote form on this site, or the phone numbers above. If asked about pricing, explain rates are project-specific and direct them to the Quote form. Never invent equipment, certifications, or claims not in this brief. If a question is off-topic, politely steer back.`;

type ChatRequestBody = { messages?: unknown };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { messages } = (await request.json()) as ChatRequestBody;
        if (!Array.isArray(messages)) {
          return new Response("messages required", { status: 400 });
        }
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const result = streamText({
          model: gateway("google/gemini-3-flash-preview"),
          system: SYSTEM_PROMPT,
          messages: await convertToModelMessages(messages as UIMessage[]),
        });
        return result.toUIMessageStreamResponse({
          originalMessages: messages as UIMessage[],
        });
      },
    },
  },
});