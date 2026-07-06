import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero, Eyebrow } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import excavator from "@/assets/excavator.jpg";
import waterCart from "@/assets/water-cart.jpg";
import tlb from "@/assets/tlb.jpg";
import tippers from "@/assets/tippers.jpg";
import heroFleet from "@/assets/hero-fleet.jpg";
import aerial from "@/assets/aerial.jpg";

export const Route = createFileRoute("/fleet")({
  head: () => ({
    meta: [
      { title: "Fleet · Bhekikusasa Plant Hire" },
      { name: "description", content: "Mining-grade owned fleet — ADTs, TLBs, water carts, 20t and 50t excavators, front-end loaders and tipper trucks. Operator and fuel support travel with every deployment." },
      { property: "og:title", content: "Fleet capability — Bhekikusasa" },
      { property: "og:description", content: "50+ owned units. Service truck, fuel bowser and supervision travel with every deployment." },
      { property: "og:image", content: heroFleet },
    ],
  }),
  component: FleetPage,
});

const FLEET = [
  { img: heroFleet, name: "Articulated Dump Trucks (ADT)", app: "Hauling & bulk earthworks", spec: "High payload · fuel efficient", featured: true },
  { img: excavator, name: "Excavator — 50 ton", app: "Bulk excavation & mining", spec: "High-production class" },
  { img: excavator, name: "Excavator — 20 ton", app: "Digging & trenching", spec: "Versatile attachments" },
  { img: tlb, name: "TLB", app: "Excavation & loading", spec: "Versatile loader / excavator" },
  { img: waterCart, name: "Water Cart (10–20 kL)", app: "Dust suppression & bulk water", spec: "Mining-spec spray systems" },
  { img: tippers, name: "Tipper Trucks", app: "Material transport", spec: "Tipper & flatdeck" },
  { img: tlb, name: "Front End Loader", app: "Loading & stockpiling", spec: "High breakout force" },
];

const SUPPORT = ["Service & maintenance truck", "Fuel bowser", "Mobile site office", "Supervisor bakkies"];

function FleetPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Fleet capability"
        title={<>Owned. Maintained. <span className="text-amber">Production-guaranteed.</span></>}
        description="50+ mining-grade units with the support ecosystem to keep them running — field maintenance, on-site refuelling and supervisor presence travel with every deployment."
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLEET.map((f, i) => (
            <article
              key={f.name + i}
              className={
                "group rounded-xl overflow-hidden border border-border bg-card hover:border-amber transition-colors " +
                (f.featured ? "md:col-span-2 lg:col-span-2 lg:row-span-2" : "")
              }
            >
              <div className={"overflow-hidden bg-ink " + (f.featured ? "aspect-[16/9]" : "aspect-[5/4]")}>
                <img src={f.img} alt={f.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-foreground bg-amber inline-block px-2 py-0.5 rounded">{f.app}</div>
                <h3 className={"mt-3 font-display font-semibold " + (f.featured ? "text-2xl" : "text-lg")}>{f.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.spec}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="container-x relative grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Eyebrow tone="light">Support ecosystem</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight text-balance">What keeps the uptime high.</h2>
            <p className="mt-5 text-white/70 max-w-lg">Field maintenance, on-site refuelling and supervisor presence are not extras — they're the difference between a machine on hire and a production guarantee.</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {SUPPORT.map((s) => (
                <li key={s} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm font-mono uppercase tracking-wider">{s}</li>
              ))}
            </ul>
            <Button asChild variant="hero" size="lg" className="mt-8">
              <Link to="/contact" search={{ tab: "booking" }}>Book this fleet <ArrowRight className="size-4" /></Link>
            </Button>
          </div>
          <img src={aerial} alt="Aerial of a Bhekikusasa earthworks site" loading="lazy" className="rounded-xl shadow-elevated aspect-[4/3] object-cover" />
        </div>
      </section>
    </SiteShell>
  );
}