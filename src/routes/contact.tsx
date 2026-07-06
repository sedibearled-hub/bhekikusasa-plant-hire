import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, Phone, Mail, MapPin, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { SiteShell } from "@/components/site/SiteShell";
import { PageHero } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type Tab = "booking" | "quote" | "contact";
const TABS: Tab[] = ["booking", "quote", "contact"];

const searchSchema = z.object({ tab: z.enum(["booking", "quote", "contact"]).optional() });

export const Route = createFileRoute("/contact")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Contact, Book & Quote · Bhekikusasa Plant Hire" },
      { name: "description", content: "Book equipment, request an online quote or talk to our team — Bhekikusasa Plant Hire, nationwide deployment from KwaZulu-Natal." },
      { property: "og:title", content: "Contact Bhekikusasa Plant Hire" },
      { property: "og:description", content: "Online booking, online quote requests and direct contact." },
    ],
  }),
  component: ContactPage,
});

const EQUIPMENT = [
  "Articulated Dump Truck (ADT)",
  "Excavator — 50 ton",
  "Excavator — 20 ton",
  "TLB",
  "Front End Loader",
  "Water Cart (10–20 kL)",
  "Tipper Truck",
  "Full fleet package",
];

function ContactPage() {
  const { tab } = Route.useSearch();
  const navigate = useNavigate();
  const active: Tab = TABS.includes((tab as Tab) ?? "quote") ? ((tab as Tab) ?? "quote") : "quote";

  return (
    <SiteShell>
      <PageHero
        eyebrow="Engage with us"
        title={<>Book equipment. <span className="text-amber">Request a quote.</span> Or call us.</>}
        description="One business day response on every enquiry. For urgent mobilisation, call the direct line."
      />

      <section className="py-16 md:py-24">
        <div className="container-x grid lg:grid-cols-[1.5fr_1fr] gap-10">
          <div>
            <Tabs
              value={active}
              onValueChange={(v) => navigate({ to: "/contact", search: { tab: v as Tab } })}
              className="w-full"
            >
              <TabsList className="grid grid-cols-3 w-full h-auto p-1 bg-secondary">
                <TabsTrigger value="booking" className="data-[state=active]:bg-ink data-[state=active]:text-white py-2.5">Online Booking</TabsTrigger>
                <TabsTrigger value="quote" className="data-[state=active]:bg-ink data-[state=active]:text-white py-2.5">Quote Request</TabsTrigger>
                <TabsTrigger value="contact" className="data-[state=active]:bg-ink data-[state=active]:text-white py-2.5">Contact</TabsTrigger>
              </TabsList>

              <TabsContent value="booking" className="mt-8"><BookingForm /></TabsContent>
              <TabsContent value="quote" className="mt-8"><QuoteForm /></TabsContent>
              <TabsContent value="contact" className="mt-8"><ContactInfo /></TabsContent>
            </Tabs>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl bg-ink text-white p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Direct lines</div>
              <a href="tel:+27662481268" className="mt-4 block font-display text-2xl hover:text-amber">066 248 1268</a>
              <a href="tel:+27823233397" className="block font-display text-2xl hover:text-amber">082 323 3397</a>
              <div className="mt-5 hairline pt-5 space-y-2 text-sm text-white/75">
                <div className="flex items-center gap-2"><Mail className="size-4 text-amber" /> spnzuza@yahoo.com</div>
                <div className="flex items-center gap-2"><MapPin className="size-4 text-amber" /> KwaZulu-Natal · Nationwide</div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber">Need help choosing?</div>
              <p className="mt-3 text-sm text-muted-foreground">Open the chat in the bottom-right corner — our AI concierge can guide you to the right equipment and hire structure before you submit.</p>
            </div>

            <div className="rounded-2xl border border-amber/40 bg-amber/10 p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-amber-foreground/80">Coverage</div>
              <p className="mt-3 text-sm">Active across KZN · MP · LP · GP · NW · FS · EC — with mobile site infrastructure for remote deployments.</p>
            </div>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}

const bookingSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30),
  company: z.string().trim().max(150).optional(),
  equipment: z.string().min(1),
  hire_type: z.enum(["wet", "dry"]),
  start_date: z.string().min(1),
  duration_days: z.coerce.number().int().min(1).max(365),
  site_location: z.string().trim().min(2).max(200),
  notes: z.string().trim().max(1000).optional(),
});

function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [equipment, setEquipment] = useState("");
  const [hireType, setHireType] = useState<"wet" | "dry">("wet");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData(e.currentTarget);
      const parsed = bookingSchema.safeParse({
        full_name: fd.get("full_name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        company: fd.get("company") || undefined,
        equipment,
        hire_type: hireType,
        start_date: fd.get("start_date"),
        duration_days: fd.get("duration_days"),
        site_location: fd.get("site_location"),
        notes: fd.get("notes") || undefined,
      });
      if (!parsed.success) {
        toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
        return;
      }
      const { error } = await supabase.from("bookings").insert(parsed.data);
      if (error) throw error;
      setDone(true);
      toast.success("Booking received. We'll be in touch within one business day.");
    } catch (err) {
      console.error(err);
      toast.error("Could not submit. Please call 066 248 1268.");
    } finally {
      setLoading(false);
    }
  }

  if (done) return <SuccessPanel title="Booking received" body="Our team will confirm equipment availability and mobilisation within one business day. For urgent enquiries, call 066 248 1268." onReset={() => setDone(false)} />;

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-7 space-y-5">
      <FormHeader title="Online booking" subtitle="Reserve equipment and operators with confirmed dates." />
      <FieldRow>
        <Field label="Full name" name="full_name" required />
        <Field label="Company" name="company" />
      </FieldRow>
      <FieldRow>
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
      </FieldRow>
      <FieldRow>
        <div className="space-y-1.5">
          <Label>Equipment <Req /></Label>
          <Select value={equipment} onValueChange={setEquipment}>
            <SelectTrigger><SelectValue placeholder="Select equipment" /></SelectTrigger>
            <SelectContent>
              {EQUIPMENT.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Hire type <Req /></Label>
          <Select value={hireType} onValueChange={(v) => setHireType(v as "wet" | "dry")}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="wet">Wet hire (operator + fuel)</SelectItem>
              <SelectItem value="dry">Dry hire (machine only)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </FieldRow>
      <FieldRow>
        <Field label="Start date" name="start_date" type="date" required />
        <Field label="Duration (days)" name="duration_days" type="number" required min={1} />
      </FieldRow>
      <Field label="Site location" name="site_location" placeholder="Town / city, province" required />
      <div className="space-y-1.5">
        <Label htmlFor="notes">Notes</Label>
        <Textarea id="notes" name="notes" rows={3} placeholder="Access constraints, working hours, anything we should know…" />
      </div>
      <Button type="submit" variant="hero" size="xl" disabled={loading} className="w-full">
        {loading ? <Loader2 className="size-4 animate-spin" /> : null} Confirm booking
      </Button>
    </form>
  );
}

const quoteSchema = z.object({
  full_name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(7).max(30),
  company: z.string().trim().max(150).optional(),
  industry: z.string().trim().max(80).optional(),
  equipment: z.string().min(1),
  hire_type: z.enum(["wet", "dry", "either"]),
  duration: z.string().trim().min(1).max(80),
  site_location: z.string().trim().min(2).max(200),
  project_description: z.string().trim().max(2000).optional(),
});

function QuoteForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [equipment, setEquipment] = useState("");
  const [hireType, setHireType] = useState<"wet" | "dry" | "either">("wet");
  const [industry, setIndustry] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const fd = new FormData(e.currentTarget);
      const parsed = quoteSchema.safeParse({
        full_name: fd.get("full_name"),
        email: fd.get("email"),
        phone: fd.get("phone"),
        company: fd.get("company") || undefined,
        industry: industry || undefined,
        equipment,
        hire_type: hireType,
        duration: fd.get("duration"),
        site_location: fd.get("site_location"),
        project_description: fd.get("project_description") || undefined,
      });
      if (!parsed.success) {
        toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
        return;
      }
      const { error } = await supabase.from("quote_requests").insert(parsed.data);
      if (error) throw error;
      setDone(true);
      toast.success("Quote request received.");
    } catch (err) {
      console.error(err);
      toast.error("Could not submit. Please call 066 248 1268.");
    } finally {
      setLoading(false);
    }
  }

  if (done) return <SuccessPanel title="Quote request received" body="A rate proposal will reach you within one business day. We may call to clarify site conditions." onReset={() => setDone(false)} />;

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-card p-7 space-y-5">
      <FormHeader title="Online quote request" subtitle="Transparent, project-specific rates — typically within one business day." />
      <FieldRow>
        <Field label="Full name" name="full_name" required />
        <Field label="Company" name="company" />
      </FieldRow>
      <FieldRow>
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
      </FieldRow>
      <FieldRow>
        <div className="space-y-1.5">
          <Label>Industry</Label>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger><SelectValue placeholder="Select industry" /></SelectTrigger>
            <SelectContent>
              {["Mining", "Civil construction", "Government / municipal", "Industrial / logistics", "Other"].map((i) => (
                <SelectItem key={i} value={i}>{i}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Equipment needed <Req /></Label>
          <Select value={equipment} onValueChange={setEquipment}>
            <SelectTrigger><SelectValue placeholder="Select equipment" /></SelectTrigger>
            <SelectContent>
              {EQUIPMENT.map((e) => <SelectItem key={e} value={e}>{e}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </FieldRow>
      <FieldRow>
        <div className="space-y-1.5">
          <Label>Hire type <Req /></Label>
          <Select value={hireType} onValueChange={(v) => setHireType(v as typeof hireType)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="wet">Wet hire (operator + fuel)</SelectItem>
              <SelectItem value="dry">Dry hire (machine only)</SelectItem>
              <SelectItem value="either">Advise me</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Field label="Duration" name="duration" placeholder="e.g. 6 weeks, 3 months, ongoing" required />
      </FieldRow>
      <Field label="Site location" name="site_location" placeholder="Town / city, province" required />
      <div className="space-y-1.5">
        <Label htmlFor="project_description">Project description</Label>
        <Textarea id="project_description" name="project_description" rows={4} placeholder="Scope of work, programme, volumes, access — anything that helps us quote accurately." />
      </div>
      <Button type="submit" variant="hero" size="xl" disabled={loading} className="w-full">
        {loading ? <Loader2 className="size-4 animate-spin" /> : null} Request quote
      </Button>
    </form>
  );
}

function ContactInfo() {
  return (
    <div className="rounded-2xl border border-border bg-card p-7 space-y-6">
      <FormHeader title="Talk to our team" subtitle="For urgent mobilisation, vendor vetting packs and named references." />
      <div className="grid sm:grid-cols-2 gap-4">
        <a href="tel:+27662481268" className="rounded-lg border border-border p-5 hover:border-amber transition-colors">
          <Phone className="size-5 text-amber" />
          <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Director / sales</div>
          <div className="mt-1 font-display text-xl">066 248 1268</div>
        </a>
        <a href="tel:+27823233397" className="rounded-lg border border-border p-5 hover:border-amber transition-colors">
          <Phone className="size-5 text-amber" />
          <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Operations</div>
          <div className="mt-1 font-display text-xl">082 323 3397</div>
        </a>
        <a href="mailto:spnzuza@yahoo.com" className="rounded-lg border border-border p-5 hover:border-amber transition-colors sm:col-span-2">
          <Mail className="size-5 text-amber" />
          <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Email</div>
          <div className="mt-1 font-display text-xl">spnzuza@yahoo.com</div>
        </a>
      </div>
      <div className="rounded-lg bg-secondary p-5 text-sm">
        <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Office hours</div>
        <p className="mt-2">Monday – Friday · 07:00 – 17:00 SAST. Mobilisation support available outside hours for active contracts.</p>
      </div>
    </div>
  );
}

function FormHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="hairline pt-0 pb-3 border-t-0 border-b border-border">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
    </div>
  );
}

function FieldRow({ children }: { children: React.ReactNode }) {
  return <div className="grid sm:grid-cols-2 gap-4">{children}</div>;
}

function Field({ label, name, required, ...props }: { label: string; name: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label} {required && <Req />}</Label>
      <Input id={name} name={name} required={required} {...props} />
    </div>
  );
}

function Req() { return <span className="text-destructive">*</span>; }

function SuccessPanel({ title, body, onReset }: { title: string; body: string; onReset: () => void }) {
  return (
    <div className={cn("rounded-2xl border border-amber bg-amber/10 p-10 text-center")}>
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber text-amber-foreground">
        <CheckCircle2 className="size-7" />
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
      <p className="mt-3 text-muted-foreground max-w-md mx-auto">{body}</p>
      <Button variant="outline" className="mt-6" onClick={onReset}>Submit another</Button>
    </div>
  );
}