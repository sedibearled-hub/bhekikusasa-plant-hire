import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Globe, Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x py-16 grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-white/95">
              <img src={logo} alt="" className="h-8 w-8" />
            </span>
            <div className="leading-none">
              <div className="font-display text-lg font-semibold">Bhekikusasa</div>
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/55">Plant Hire · est. 2003</div>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm text-white/65 text-balance">
            A Level 1 B-BBEE earthmoving, mining support and civil construction enterprise — building tomorrow through excellence today.
          </p>
          <div className="mt-6 flex gap-2">
            <span className="rounded-full border border-amber/40 bg-amber/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-amber">B-BBEE Level 1</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-white/70">ISO 45001 aligned</span>
          </div>
          <div className="mt-6 flex items-center gap-2.5">
            <a href="https://wa.me/27662481268" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-mint hover:text-ink hover:border-mint transition-colors">
              <MessageCircle className="size-4" />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-amber hover:text-ink hover:border-amber transition-colors">
              <Facebook className="size-4" />
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-amber hover:text-ink hover:border-amber transition-colors">
              <Instagram className="size-4" />
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-amber hover:text-ink hover:border-amber transition-colors">
              <Linkedin className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/services" className="text-white/80 hover:text-amber">Services</Link></li>
            <li><Link to="/fleet" className="text-white/80 hover:text-amber">Fleet</Link></li>
            <li><Link to="/case-studies" className="text-white/80 hover:text-amber">Case studies</Link></li>
            <li><Link to="/about" className="text-white/80 hover:text-amber">About</Link></li>
            <li><Link to="/compliance" className="text-white/80 hover:text-amber">Compliance</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">Engage</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/contact" search={{ tab: "quote" }} className="text-white/80 hover:text-amber">Request a quote</Link></li>
            <li><Link to="/contact" search={{ tab: "booking" }} className="text-white/80 hover:text-amber">Book equipment</Link></li>
            <li><Link to="/contact" search={{ tab: "contact" }} className="text-white/80 hover:text-amber">Contact us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2 text-white/80"><Phone className="mt-0.5 size-4 text-amber" /><div>066 248 1268<br />082 323 3397</div></li>
            <li className="flex items-start gap-2 text-white/80"><Mail className="mt-0.5 size-4 text-amber" /> spnzuza@yahoo.com</li>
            <li className="flex items-start gap-2 text-white/80"><Globe className="mt-0.5 size-4 text-amber" /> bhekikusasaplanthire.co.za</li>
            <li className="flex items-start gap-2 text-white/80"><MapPin className="mt-0.5 size-4 text-amber" /> KwaZulu-Natal · Nationwide</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col md:flex-row items-center justify-between gap-3 py-5 text-xs text-white/50 font-mono">
          <span>© {new Date().getFullYear()} Bhekikusasa Trading 2003 CC · Reg. 2003/059147/23 · VAT 4190269656</span>
          <span>Reliable equipment. Exceptional results.</span>
        </div>
      </div>
    </footer>
  );
}