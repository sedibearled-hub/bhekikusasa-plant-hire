import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/fleet", label: "Fleet" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/about", label: "About" },
  { to: "/compliance", label: "Compliance" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-xl supports-[backdrop-filter]:bg-ink/70 text-white">
      <div className="container-x flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" aria-label="Bhekikusasa Plant Hire — home">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-white/95">
            <img src={logo} alt="" width={28} height={28} className="h-7 w-7" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[15px] font-semibold tracking-tight">Bhekikusasa</span>
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/55">Plant Hire</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 text-sm text-white/75 hover:text-white transition-colors"
              activeProps={{ className: "text-amber" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+27662481268"
            className="flex items-center gap-2 text-sm font-mono text-white/70 hover:text-white"
          >
            <Phone className="size-3.5" /> 066 248 1268
          </a>
          <Button asChild variant="hero" size="default">
            <Link to="/contact" search={{ tab: "quote" }}>Get a quote</Link>
          </Button>
        </div>

        <button
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div className={cn("lg:hidden overflow-hidden transition-[max-height] duration-300", open ? "max-h-[480px] border-t border-white/10" : "max-h-0")}>
        <div className="container-x py-4 flex flex-col gap-1">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2.5 text-sm text-white/85 hover:bg-white/5"
              activeProps={{ className: "bg-white/5 text-amber" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
          <div className="mt-3 flex flex-col gap-2">
            <Button asChild variant="hero" size="lg">
              <Link to="/contact" search={{ tab: "quote" }} onClick={() => setOpen(false)}>
                Get a quote
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <Link to="/contact" search={{ tab: "booking" }} onClick={() => setOpen(false)}>
                Book equipment
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}