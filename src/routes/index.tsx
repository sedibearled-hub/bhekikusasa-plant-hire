import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Truck, HardHat, Droplets, Mountain, Building2, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteShell } from "@/components/site/SiteShell";
import { Eyebrow, Stat } from "@/components/site/SectionHeading";
import heroFleet from "@/assets/hero-fleet.jpg";
import aerial from "@/assets/aerial.jpg";
import team from "@/assets/team.jpg";
import excavator from "@/assets/excavator.jpg";
import waterCart from "@/assets/water-cart.jpg";
import tlb from "@/assets/tlb.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bhekikusasa Plant Hire | Earthmoving, Mining & Civil Infrastructure SA" },
      { name: "description", content: "Level 1 B-BBEE plant hire across South Africa — mining-grade fleet, certified operators, zero-harm operations. Book equipment or request a quote online." },
      { property: "og:title", content: "Bhekikusasa Plant Hire — Reliable equipment. Exceptional results." },
      { property: "og:description", content: "Earthmoving, mining support, civil construction, water infrastructure. Nationwide deployment. B-BBEE Level 1." },
      { property: "og:image", content: heroFleet },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { icon: Mountain, title: "Earthmoving", body: "Site clearance, bulk excavation, cut & fill, trenching, road formation." },
  { icon: HardHat, title: "Mining support", body: "Opencast load & haul, stockpile management, dust suppression, rehabilitation." },
  { icon: Building2, title: "Civil construction", body: "Roads, stormwater, foundations, retaining structures and platforms." },
  { icon: Droplets, title: "Water infrastructure", body: "Bulk water, reticulation, pipelines, reservoirs and pump stations." },
  { icon: Truck, title: "Transport & logistics", body: "Tipper and flatdeck transport for materials and machinery." },
  { icon: ShieldCheck, title: "HSE & compliance", body: "ISO 45001-aligned safety, certified operators, full vendor file." },
];

const FLEET = [
  { img: excavator, name: "Excavators · 20t & 50t", spec: "Bulk excavation · mining-grade" },
  { img: waterCart, name: "Water carts · 10–20 kL", spec: "Dust suppression · spray system" },
  { img: tlb, name: "TLBs", spec: "Versatile loader / excavator" },
];

const TICKER = [
  "Level 1 B-BBEE", "135% Procurement Recognition", "ISO 45001 Aligned",
  "CSD Registered", "SARS Compliant", "COIDA Compliant", "Nationwide Mobilisation",
  "Owned Fleet · No Brokers", "Zero-Harm Operating Culture",
];

function Index() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative bg-ink text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroFleet} alt="Articulated dump truck and excavators at sunrise" className="h-full w-full object-cover opacity-40" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>
        <div className="container-x relative pt-20 pb-24 md:pt-28 md:pb-36">
          <div className="max-w-3xl">
            <Eyebrow tone="light">Plant Hire · Nationwide Since 2003</Eyebrow>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold leading-[1.02] tracking-tight text-balance">
              Plant hire built for South Africa's <span className="text-amber">R1.07 trillion</span> infrastructure decade.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/75 text-balance">
              Bhekikusasa Trading 2003 CC is a Level 1 B-BBEE earthmoving, mining support and civil infrastructure partner — owned fleet, certified operators, zero-harm operations, deployed across seven provinces.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact" search={{ tab: "quote" }}>
                  Request a quote <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="xl">
                <Link to="/contact" search={{ tab: "booking" }}>Book equipment</Link>
              </Button>
            </div>
          </div>

          {/* Hero stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 max-w-4xl">
            {[
              { v: "15+", l: "Years' experience" },
              { v: "100+", l: "Projects delivered" },
              { v: "50+", l: "Equipment units" },
              { v: "7", l: "Provinces served" },
            ].map((s) => (
              <div key={s.l} className="border-l-2 border-amber pl-4">
                <div className="font-display text-4xl md:text-5xl font-semibold">{s.v}</div>
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance ticker */}
      <section className="bg-ink text-amber border-y border-white/10 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap py-3.5">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="px-8 font-mono text-xs uppercase tracking-[0.22em] flex items-center gap-3">
              <CheckCircle2 className="size-3.5" /> {t}
            </span>
          ))}
        </div>
      </section>

      {/* Value proposition */}
      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-[1fr_1.4fr] gap-16 items-start">
          <div className="lg:sticky lg:top-24">
            <Eyebrow>Why Bhekikusasa</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              We remove two risks every site carries: <span className="text-amber-foreground bg-amber px-2">downtime</span> and <span className="underline decoration-amber decoration-4 underline-offset-4">safety exposure</span>.
            </h2>
            <p className="mt-6 text-muted-foreground max-w-md">
              A modern, owned fleet with qualified operators, a disciplined maintenance programme, and a compliance file that clears any vendor vetting — public or private.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {[
              { t: "Capital efficiency", b: "Hiring converts heavy plant from a depreciating asset into a flexible operating cost — capacity scales with your pipeline." },
              { t: "Uptime as a contract", b: "Our own service truck, fuel bowser and minimal-downtime maintenance travel with the fleet." },
              { t: "Procurement value", b: "Level 1 B-BBEE delivers 135% preferential procurement recognition on every rand spent." },
              { t: "Single accountability", b: "Plant, operators, fuel, transport and supervision — one contract, one point of accountability." },
              { t: "Nationwide mobilisation", b: "Rapid deployment across seven provinces, including remote mining and municipal sites." },
              { t: "Zero-harm culture", b: "An HSE system aligned with ISO 45001 — protecting people, schedule and reputation." },
            ].map((x, i) => (
              <div key={i}>
                <div className="font-mono text-[11px] text-amber-foreground/0">
                  <span className="text-amber bg-ink rounded px-1.5 py-0.5">0{i + 1}</span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold">{x.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{x.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-secondary py-24">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <Eyebrow>What we do</Eyebrow>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight">
                Six service lines.<br />One accountable partner.
              </h2>
            </div>
            <Button asChild variant="default"><Link to="/services">Explore services <ArrowRight className="size-4" /></Link></Button>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s) => (
              <div key={s.title} className="group relative bg-card rounded-xl border border-border p-6 hover:border-amber transition-colors">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-ink text-amber group-hover:bg-amber group-hover:text-ink transition-colors">
                  <s.icon className="size-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet preview */}
      <section className="py-24 md:py-32 bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="container-x relative">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <Eyebrow tone="light">Fleet capability</Eyebrow>
              <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight">Mining-grade. Project-ready.</h2>
              <p className="mt-4 text-white/65 max-w-xl">50+ owned units, directly employed operators, in-house maintenance — no broker layers, no subcontracted accountability.</p>
            </div>
            <Button asChild variant="outlineLight"><Link to="/fleet">Browse the fleet <ArrowRight className="size-4" /></Link></Button>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {FLEET.map((f) => (
              <Link key={f.name} to="/fleet" className="group block rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-amber transition-colors">
                <div className="aspect-[5/4] overflow-hidden bg-ink">
                  <img src={f.img} alt={f.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">{f.spec}</div>
                  <div className="mt-1.5 font-display text-lg font-semibold">{f.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industry insights */}
      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Eyebrow>Industry insights · 2026</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              South Africa's largest infrastructure programme in history.
            </h2>
            <p className="mt-5 text-muted-foreground max-w-lg">
              National Treasury's 2026 Budget commits public-sector infrastructure spending exceeding R1.07 trillion over the medium term — channelled through SOEs, provinces and municipalities, with 63 public-private partnership projects moving to market.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-y-6 gap-x-8 max-w-md">
              <Stat value="R417.6bn" label="Transport & logistics" />
              <Stat value="R213.6bn" label="Energy" />
              <Stat value="R185.2bn" label="Water & sanitation" />
              <Stat value="R65.4bn" label="Health" />
            </div>
            <p className="mt-6 text-xs font-mono text-muted-foreground">Source · National Treasury, 2026 Budget Review (MTEF)</p>
          </div>
          <div className="relative">
            <img src={aerial} alt="Aerial of a large civil earthworks site" loading="lazy" className="rounded-xl shadow-elevated aspect-[4/3] object-cover" />
            <div className="absolute -bottom-6 -left-6 bg-amber text-ink rounded-lg p-5 max-w-[240px] shadow-amber">
              <div className="font-display text-3xl font-semibold leading-none">135%</div>
              <div className="mt-2 text-xs leading-snug">Preferential procurement recognition on every rand spent with Bhekikusasa.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-secondary py-24">
        <div className="container-x grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight">Accountable from the top.</h2>
            <p className="mt-5 text-muted-foreground max-w-xl">
              Under Director <strong className="text-foreground">Mr Sipho Phanuel Nzuza</strong>, Bhekikusasa has grown into a multi-province operation with a single non-negotiable operating standard: safe, reliable delivery that protects the client's programme.
            </p>
            <blockquote className="mt-8 border-l-2 border-amber pl-5 font-display text-xl italic text-balance max-w-lg">
              "We measure ourselves on the three things our clients' boards measure: delivered scope, safe operations and predictable cost."
            </blockquote>
          </div>
          <img src={team} alt="Bhekikusasa operations team" loading="lazy" className="rounded-xl shadow-elevated aspect-[16/9] object-cover" />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-amber/30 blur-3xl" />
        <div className="container-x py-24 md:py-32 relative">
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 items-end">
            <div>
              <Eyebrow tone="light">Let's build tomorrow together</Eyebrow>
              <h2 className="mt-5 font-display text-4xl md:text-6xl font-semibold tracking-tight text-balance">
                Secure mining-grade capacity before the pipeline tightens.
              </h2>
              <p className="mt-5 max-w-xl text-white/70">
                Request a transparent rate proposal or book equipment online — our team responds within one business day.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild variant="hero" size="xl"><Link to="/contact" search={{ tab: "quote" }}>Request a quote</Link></Button>
                <Button asChild variant="outlineLight" size="xl"><Link to="/contact" search={{ tab: "booking" }}>Book equipment</Link></Button>
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Direct line</div>
              <div className="mt-3 font-display text-3xl">066 248 1268</div>
              <div className="font-display text-3xl">082 323 3397</div>
              <div className="mt-4 text-sm text-white/70">spnzuza@yahoo.com</div>
              <div className="mt-1 text-sm text-white/70 flex items-center gap-1.5"><MapPin className="size-3.5 text-amber" /> KwaZulu-Natal · Nationwide</div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
