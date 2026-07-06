import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero, Eyebrow, Stat } from "@/components/site/SectionHeading";
import team from "@/assets/team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · Bhekikusasa Plant Hire" },
      { name: "description", content: "Bhekikusasa Trading 2003 CC — a proudly South African, black-owned plant hire and infrastructure services enterprise led by Mr Sipho Phanuel Nzuza." },
      { property: "og:title", content: "About Bhekikusasa Plant Hire" },
      { property: "og:description", content: "Black-owned, Level 1 B-BBEE, 15+ years building South Africa's infrastructure backbone." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { t: "Integrity", b: "Honest, transparent, accountable." },
  { t: "Reliability", b: "On time, every time." },
  { t: "Safety", b: "Zero harm in every operation." },
  { t: "Excellence", b: "Quality is our commitment." },
  { t: "Accountability", b: "We own our results." },
];

function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Who we are"
        title={<>Black-owned. <span className="text-amber">Nationally deployed.</span> Built for the long programme.</>}
        description="A proudly South African plant hire and infrastructure services enterprise delivering earthmoving, mining support, civil construction, water infrastructure and transport solutions across seven provinces."
      />

      <section className="py-24">
        <div className="container-x grid lg:grid-cols-[1fr_1.2fr] gap-14">
          <div>
            <Eyebrow>Vision & mission</Eyebrow>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
              To be one of South Africa's leading plant hire and infrastructure development companies.
            </h2>
            <p className="mt-5 text-muted-foreground max-w-md">
              We exist to provide reliable equipment, skilled operators and innovative solutions that create lasting value for our clients.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {VALUES.map((v) => (
              <div key={v.t} className="rounded-lg border border-border bg-card p-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Value</div>
                <div className="mt-2 font-display text-xl font-semibold">{v.t}</div>
                <p className="mt-1.5 text-sm text-muted-foreground">{v.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="container-x">
          <Eyebrow>About the company</Eyebrow>
          <div className="mt-8 grid md:grid-cols-3 gap-8 max-w-5xl">
            <Stat value="Bhekikusasa Trading 2003 CC" label="Legal entity" />
            <Stat value="2003/059147/23" label="Registration number" />
            <Stat value="4190269656" label="VAT number" />
            <Stat value="Level 1" label="B-BBEE contributor" sub="135% procurement recognition" />
            <Stat value="ISO 45001" label="HSE alignment" />
            <Stat value="7" label="Provinces · KZN HQ" sub="KZN · MP · LP · GP · NW · FS · EC" />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x grid lg:grid-cols-[1fr_1.2fr] gap-14 items-center">
          <img src={team} alt="Bhekikusasa operations team" loading="lazy" className="rounded-xl shadow-elevated aspect-[16/10] object-cover" />
          <div>
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="mt-4 font-display text-3xl md:text-4xl font-semibold tracking-tight">Mr Sipho Phanuel Nzuza</h2>
            <div className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-amber">Managing Member · Director</div>
            <p className="mt-5 text-muted-foreground">
              An experienced leader with a strong background in mining, construction and business management. Mr Nzuza combines hands-on operational knowledge with disciplined commercial leadership.
            </p>
            <p className="mt-4 text-muted-foreground">
              Under his direction, Bhekikusasa has grown into a multi-province operation with a single non-negotiable operating standard: safe, reliable delivery that protects the client's programme.
            </p>

            <div className="mt-8 rounded-xl border border-border bg-card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Organisational structure</div>
              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                {["Operations Manager", "Finance Manager", "HSE Manager", "Commercial Manager", "Site Supervisors", "Fleet Coordinators", "Plant Maintenance", "Admin & Support"].map((r) => (
                  <div key={r} className="rounded-md bg-secondary px-3 py-2">{r}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}