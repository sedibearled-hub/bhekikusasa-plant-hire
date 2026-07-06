import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const transport = new DefaultChatTransport({ api: "/api/chat" });

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport,
    messages: [
      {
        id: "welcome",
        role: "assistant",
        parts: [{ type: "text", text: "Hi, I'm Bheki — your AI concierge at Bhekikusasa Plant Hire. Ask about equipment, hire rates, coverage, or compliance, or let me guide you to a booking or quote." }],
      },
    ],
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input.trim() });
    setInput("");
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "fixed bottom-5 right-5 z-50 grid place-items-center rounded-full shadow-amber transition-all",
          open ? "h-12 w-12 bg-ink text-white" : "h-14 w-14 bg-amber text-ink hover:scale-105",
        )}
        aria-label={open ? "Close chat" : "Open chat with Bheki AI"}
      >
        {open ? <X className="size-5" /> : <MessageSquare className="size-6" />}
        {!open && (
          <span className="absolute -top-1 -right-1 grid h-4 w-4 place-items-center rounded-full bg-mint">
            <Sparkles className="size-2.5 text-ink" />
          </span>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-50 w-[min(92vw,400px)] flex flex-col rounded-xl border border-border bg-card shadow-elevated overflow-hidden h-[560px] max-h-[80vh]">
          <div className="bg-ink text-white px-4 py-3 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-amber text-ink">
              <Sparkles className="size-4" />
            </span>
            <div className="flex-1">
              <div className="text-sm font-semibold leading-tight">Bheki · AI Concierge</div>
              <div className="text-[11px] text-white/55 flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-mint animate-pulse" /> Online · replies in seconds
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-muted/30">
            {messages.map((m) => {
              const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
              const isUser = (m.role as string) === "user";
              return (
                <div key={m.id} className={cn("flex", isUser ? "justify-end" : "justify-start")}>
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap leading-relaxed",
                      isUser ? "bg-ink text-white rounded-br-sm" : "bg-white text-foreground border border-border rounded-bl-sm",
                    )}
                  >
                    {text}
                  </div>
                </div>
              );
            })}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-border rounded-2xl rounded-bl-sm px-3.5 py-2.5">
                  <span className="inline-flex gap-1">
                    <span className="size-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]" />
                    <span className="size-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]" />
                    <span className="size-1.5 rounded-full bg-muted-foreground animate-bounce" />
                  </span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="border-t border-border bg-card p-3 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about equipment, rates, coverage…"
              className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" variant="hero" disabled={isLoading || !input.trim()}>
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      )}
    </>
  );
}