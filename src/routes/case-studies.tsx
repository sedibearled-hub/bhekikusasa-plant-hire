import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero, Eyebrow } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import heroFleet from "@/assets/hero-fleet.jpg";
import aerial from "@/assets/aerial.jpg";
import waterCart from "@/assets/water-cart.jpg";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: "Case Studies · Bhekikusasa Plant Hire" },
      { name: "description", content: "Representative engagements across mining, civil and water infrastructure — opencast coal load & haul, bulk earthworks, municipal water schemes." },
      { property: "og:title", content: "Case Studies — Bhekikusasa" },
      { property: "og:description", content: "Production sustained, programmes protected, HSE statistics reported daily." },
    ],
  }),
  component: CaseStudiesPage,
});

const CASES = [
  {
    img: heroFleet,
    tag: "Mining support · Mpumalanga",
    title: "Opencast coal — load & haul and dust suppression",
    context: "A coal mining operation required supplementary load-and-haul capacity and continuous dust suppression to maintain production targets and environmental compliance during a high-demand contract period.",
    scope: "Wet-hire deployment of ADTs, a 50-ton excavator, front end loader and 20 000 L water carts with operators, supported by an on-site fuel bowser and field maintenance.",
    outcomes: [
      "Production capacity sustained through peak demand without client capital outlay",
      "Environmental compliance maintained via continuous dust suppression",
      "Single accountable supplier across plant, operators and fuel",
    ],
  },
  {
    img: aerial,
    tag: "Civil infrastructure",
    title: "Bulk earthworks for an industrial platform",
    context: "A main contractor needed compliant bulk-earthworks capacity for an industrial platform with strict programme milestones.",
    scope: "Multi-machine deployment: excavators, ADTs, front end loaders and tipper trucks with operators, supervision and integrated daily reporting.",
    outcomes: [
      "Earthworks milestones met within the main contractor's programme",
      "Single accountable supplier simplified site management",
      "Daily production and HSE reporting integrated into contract administration",
    ],
  },
  {
    img: waterCart,
    tag: "Water & municipal",
    title: "Reticulation and bulk water support",
    context: "Municipal water scheme required reliable transport and dust suppression alongside excavation and trenching capacity.",
    scope: "TLBs, water carts and tipper trucks deployed on a wet-hire structure, with fuel bowser and supervisor presence on site.",
    outcomes: [
      "Reliable equipment availability through the construction window",
      "HSE statistics and operator certification maintained throughout",
      "Predictable monthly invoicing aligned to client reconciliation",
    ],
  },
];

function CaseStudiesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Representative engagements"
        title={<>Production sustained. <span className="text-amber">Programmes protected.</span></>}
        description="Client identities are withheld; named references and contactable testimonials are available to qualified procurement teams on request."
      />

      <section className="py-20 md:py-28">
        <div className="container-x space-y-16">
          {CASES.map((c, i) => (
            <article key={c.title} className={"grid lg:grid-cols-2 gap-10 items-center " + (i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : "")}>
              <img src={c.img} alt={c.title} loading="lazy" className="rounded-xl shadow-elevated aspect-[4/3] object-cover" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">{c.tag}</div>
                <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">{c.title}</h2>
                <div className="mt-6 space-y-4 text-sm text-muted-foreground">
                  <div><div className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground">Context</div><p className="mt-1.5">{c.context}</p></div>
                  <div><div className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground">Scope of work</div><p className="mt-1.5">{c.scope}</p></div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground">Outcomes</div>
                    <ul className="mt-2 space-y-1.5">
                      {c.outcomes.map((o) => (
                        <li key={o} className="flex gap-2"><span className="text-amber mt-0.5">→</span><span>{o}</span></li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white py-20">
        <div className="container-x flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <Eyebrow tone="light">References on request</Eyebrow>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold tracking-tight">Need named references for vendor vetting?</h2>
          </div>
          <Button asChild variant="hero" size="xl"><Link to="/contact" search={{ tab: "contact" }}>Request references <ArrowRight className="size-4" /></Link></Button>
        </div>
      </section>
    </SiteShell>
  );
}