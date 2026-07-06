import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero, Eyebrow } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/compliance")({
  head: () => ({
    meta: [
      { title: "Compliance & HSE · Bhekikusasa Plant Hire" },
      { name: "description", content: "Level 1 B-BBEE, CIPC, SARS, VAT, CSD, COIDA compliant. ISO 45001-aligned HSE system. Governance that clears any vendor vetting." },
      { property: "og:title", content: "Compliance — Bhekikusasa" },
      { property: "og:description", content: "Level 1 B-BBEE · 135% procurement recognition · zero-harm operating culture." },
    ],
  }),
  component: CompliancePage,
});

const FILES = [
  { t: "CIPC registered", b: "Entity in good standing" },
  { t: "SARS tax compliant", b: "Clearance on request" },
  { t: "VAT registered", b: "VAT no. 4190269656" },
  { t: "CSD registered", b: "Report on request" },
  { t: "COIDA compliant", b: "Letter of good standing" },
  { t: "Health & Safety", b: "HSE file per site" },
];

const HSE_STATS = [
  { v: "0", l: "Harm target every site" },
  { v: "100%", l: "Certified operators" },
  { v: "Daily", l: "Pre-start inspections" },
  { v: "24h", l: "Incident reporting SLA" },
];

function CompliancePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Compliance & procurement value"
        title={<>Governance that <span className="text-amber">clears vendor vetting.</span></>}
        description="Every R1.00 spent with Bhekikusasa counts as R1.35 toward your preferential procurement scorecard. The compliance file is ready for public and private buyers alike."
      />

      <section className="py-20">
        <div className="container-x grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <div>
            <Eyebrow>Compliance file</Eyebrow>
            <div className="mt-6 grid sm:grid-cols-2 gap-3">
              {FILES.map((f) => (
                <div key={f.t} className="flex items-start gap-3 rounded-lg border border-border bg-card p-5">
                  <CheckCircle2 className="size-5 text-amber mt-0.5" />
                  <div>
                    <div className="font-semibold">{f.t}</div>
                    <div className="text-sm text-muted-foreground">{f.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-ink text-white p-7 shadow-elevated">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">B-BBEE recognition</div>
            <div className="mt-3 font-display text-6xl font-semibold">135%</div>
            <p className="mt-3 text-sm text-white/70">Procurement recognition — Level 1 contributor. Improves your B-BBEE scorecard while securing mining-grade plant capacity.</p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-md bg-white/5 px-3 py-2.5"><span className="text-amber">Mining houses</span><br />Charter procurement targets</div>
              <div className="rounded-md bg-white/5 px-3 py-2.5"><span className="text-amber">Public sector</span><br />PPPFA-aligned evaluation</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="container-x relative">
          <Eyebrow tone="light">Safety, Health, Environment & Quality</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight max-w-3xl text-balance">
            Zero harm. Every operation. Aligned with ISO 45001 principles.
          </h2>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 max-w-4xl">
            {HSE_STATS.map((s) => (
              <div key={s.l} className="border-l-2 border-amber pl-4">
                <div className="font-display text-4xl md:text-5xl font-semibold">{s.v}</div>
                <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">{s.l}</div>
              </div>
            ))}
          </div>

          <blockquote className="mt-14 max-w-3xl border-l-2 border-amber pl-6 text-lg text-white/85 italic text-balance">
            For a mining or municipal executive, our HSE system means one thing: Bhekikusasa equipment on your site does not become your audit finding.
          </blockquote>

          <Button asChild variant="hero" size="xl" className="mt-10">
            <Link to="/contact" search={{ tab: "contact" }}><ShieldCheck className="size-4" /> Request compliance pack</Link>
          </Button>
        </div>
      </section>
    </SiteShell>
  );
}