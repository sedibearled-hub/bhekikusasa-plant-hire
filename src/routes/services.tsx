import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mountain, HardHat, Building2, Droplets, Truck, ShieldCheck, ClipboardCheck } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero, Eyebrow } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services · Bhekikusasa Plant Hire" },
      { name: "description", content: "Plant hire, earthmoving, mining support, civil construction, water infrastructure, transport — delivered with one accountable partner across South Africa." },
      { property: "og:title", content: "Services — Bhekikusasa Plant Hire" },
      { property: "og:description", content: "Six service lines. One accountable partner. Dry hire and wet hire structures available." },
    ],
  }),
  component: ServicesPage,
});

const SERVICES = [
  { icon: ClipboardCheck, title: "Plant hire", body: "Well-maintained earthmoving and construction equipment, dry or wet hire, short or long term. Minimum 8-hour periods; long-term framework rates available." },
  { icon: Mountain, title: "Earthmoving", body: "Site clearance, bulk excavation, cut and fill, trenching, road formation and material handling at production rates." },
  { icon: HardHat, title: "Mining support", body: "Opencast support, load and haul, stockpile management, dust suppression and post-mining rehabilitation." },
  { icon: Building2, title: "Civil construction", body: "Roads, stormwater, foundations, concrete works, retaining structures and platforms — to contractor specification." },
  { icon: Droplets, title: "Water infrastructure", body: "Bulk water supply, reticulation, pipelines, reservoirs and pump stations for municipal and industrial clients." },
  { icon: Truck, title: "Transport & logistics", body: "Tipper and flatdeck transport for materials and machinery — mobilised nationwide." },
];

const STEPS = [
  { n: "01", t: "Scope", b: "Site visit, technical requirements, equipment matching and a transparent rate proposal." },
  { n: "02", t: "Contract", b: "Hire agreement, HSE file, operator certification and compliance pack lodged with procurement." },
  { n: "03", t: "Mobilise", b: "Rapid nationwide deployment — plant, operators, fuel bowser and supervision arrive project-ready." },
  { n: "04", t: "Execute", b: "Daily production reporting, supervisor oversight and preventive maintenance — uptime at maximum." },
  { n: "05", t: "Report", b: "Hour records, HSE statistics and invoicing aligned to your month-end. No surprises at reconciliation." },
];

function ServicesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="What we do · How we work"
        title={<>Six service lines. <span className="text-amber">One accountable partner.</span></>}
        description="Plant, operators, fuel, transport and supervision under one contract. The same operating standard from a single TLB up to a 50-ton excavator fleet."
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s) => (
            <article key={s.title} className="group rounded-xl border border-border p-7 bg-card hover:border-amber transition-colors">
              <div className="grid h-12 w-12 place-items-center rounded-lg bg-ink text-amber group-hover:bg-amber group-hover:text-ink transition-colors">
                <s.icon className="size-5" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Engagement model */}
      <section className="bg-secondary py-24">
        <div className="container-x">
          <Eyebrow>Engagement model</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight max-w-2xl text-balance">From enquiry to delivery — predictable at every step.</h2>

          <ol className="mt-12 grid md:grid-cols-5 gap-4">
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-xl bg-card border border-border p-5">
                <div className="font-mono text-xs text-amber">{s.n}</div>
                <div className="mt-2 font-display text-lg font-semibold">{s.t}</div>
                <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Hire structures */}
      <section className="py-24">
        <div className="container-x grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-border bg-card p-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Dry hire</div>
            <h3 className="mt-3 font-display text-3xl font-semibold">Machine only</h3>
            <p className="mt-4 text-muted-foreground">For clients with their own operators and fuel supply. Lowest rate per hour; the client carries operating inputs.</p>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex gap-2"><ShieldCheck className="size-4 text-amber mt-0.5" /> Min 8-hour hire period</li>
              <li className="flex gap-2"><ShieldCheck className="size-4 text-amber mt-0.5" /> Mobilisation quoted separately</li>
              <li className="flex gap-2"><ShieldCheck className="size-4 text-amber mt-0.5" /> Long-term contract rates available</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-ink text-white p-8 border border-amber/40 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-amber/30 blur-3xl" />
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Wet hire · recommended</div>
            <h3 className="mt-3 font-display text-3xl font-semibold">Operator + fuel included</h3>
            <p className="mt-4 text-white/70">A single all-in rate. Bhekikusasa is accountable for productivity, compliance and fuel logistics.</p>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex gap-2"><ShieldCheck className="size-4 text-amber mt-0.5" /> Certified operator and fuel bowser</li>
              <li className="flex gap-2"><ShieldCheck className="size-4 text-amber mt-0.5" /> Daily production reports</li>
              <li className="flex gap-2"><ShieldCheck className="size-4 text-amber mt-0.5" /> Field maintenance on site</li>
            </ul>
            <Button asChild variant="hero" size="lg" className="mt-7">
              <Link to="/contact" search={{ tab: "quote" }}>Request a wet-hire quote <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}