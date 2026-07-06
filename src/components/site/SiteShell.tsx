import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { ChatWidget } from "./ChatWidget";
import { MessageCircle } from "lucide-react";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatWidget />
      <a
        href="https://wa.me/27662481268?text=Hi%20Bhekikusasa%2C%20I%27d%20like%20to%20enquire%20about%20plant%20hire."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-24 left-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-mint text-ink shadow-elevated hover:scale-105 transition-transform"
      >
        <MessageCircle className="size-6" />
      </a>
    </div>
  );
}