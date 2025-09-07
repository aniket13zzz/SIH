import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Check, Rocket, Users, Shield, Lightbulb, Mail, FileText, ChartBar, Calendar, Github, ExternalLink, Menu, X, ArrowRight, Upload, Phone } from "lucide-react";

/**
 * Single-file React site inspired by common SIH-style hackathon features.
 * Sections: Landing, Features, Timeline, Team, Submit Idea, FAQ, Contact, Dashboard
 * - TailwindCSS styling
 * - shadcn/ui for polished components
 * - framer-motion for subtle animations
 * - recharts for sample analytics in Dashboard
 *
 * Drop this file into a Vite + React + TS/JS app and import as the default route.
 */

const nav = [
  { id: "home", label: "Home" },
  { id: "features", label: "Features" },
  { id: "timeline", label: "Timeline" },
  { id: "team", label: "Team" },
  { id: "submit", label: "Submit Idea" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
  { id: "dashboard", label: "Dashboard" },
];

function useScrollTo() {
  return (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

function Navbar({ onOpenAuth }: { onOpenAuth: () => void }) {
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();
  return (
    <div className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Rocket className="h-6 w-6" />
          <span className="font-bold text-lg">NovaHack</span>
          <Badge className="ml-2" variant="secondary">SIH‑style</Badge>
        </div>
        <div className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <button key={n.id} onClick={() => scrollTo(n.id)} className="text-sm hover:text-black/80 text-black/60">
              {n.label}
            </button>
          ))}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-2xl">Get Started</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Create your account</DialogTitle>
              </DialogHeader>
              <AuthForm mode="signup" />
            </DialogContent>
          </Dialog>
          <Button variant="outline" className="rounded-2xl" onClick={onOpenAuth}>Sign in</Button>
        </div>
        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container mx-auto px-4 py-3 grid gap-2">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => {
                  setOpen(false);
                  const el = document.getElementById(n.id);
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="text-left py-2 text-black/70 hover:text-black"
              >
                {n.label}
              </button>
            ))}
            <div className="flex gap-2 pt-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full rounded-2xl">Get Started</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Create your account</DialogTitle>
                  </DialogHeader>
                  <AuthForm mode="signup" />
                </DialogContent>
              </Dialog>
              <Button variant="outline" className="w-full rounded-2xl" onClick={onOpenAuth}>Sign in</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="container mx-auto px-4 pt-16 pb-10 md:pt-24 md:pb-16">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Build, innovate, and submit solutions—fast.
          </motion.h1>
          <p className="mt-4 text-lg text-black/70">
            A modern hackathon platform to discover problem statements, form teams, track the timeline, and submit ideas with a real‑time dashboard.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-2xl">
                  Submit your idea <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl">
                <DialogHeader>
                  <DialogTitle>Quick Idea Submission</DialogTitle>
                </DialogHeader>
                <IdeaForm compact />
              </DialogContent>
            </Dialog>
            <a href="#features" className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-2xl border hover:bg-black/5">
              Explore features <ExternalLink className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-black/60">
            <div className="flex items-center gap-2"><Shield className="h-4 w-4" /> Secure</div>
            <div className="flex items-center gap-2"><Users className="h-4 w-4" /> Team‑ready</div>
            <div className="flex items-center gap-2"><ChartBar className="h-4 w-4" /> Analytics</div>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="md:order-last">
          <div className="rounded-3xl shadow-lg border overflow-hidden bg-gradient-to-br from-white to-slate-50">
            <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1600&auto=format&fit=crop" alt="Hackathon teamwork" className="w-full h-72 object-cover" />
            <div className="p-4">
              <p className="text-sm text-black/70">Collaborate with mentors and peers to transform ideas into deployable prototypes.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: <Lightbulb className="h-5 w-5" />, title: "Problem Statements", desc: "Browse curated, domain‑tagged challenges." },
    { icon: <Users className="h-5 w-5" />, title: "Team Management", desc: "Create/join teams, roles & invites." },
    { icon: <Calendar className="h-5 w-5" />, title: "Event Timeline", desc: "Track milestones & deliverables." },
    { icon: <FileText className="h-5 w-5" />, title: "Idea Submission", desc: "Rich form with attachments." },
    { icon: <Shield className="h-5 w-5" />, title: "Review & Scoring", desc: "Mentor review workflows." },
    { icon: <ChartBar className="h-5 w-5" />, title: "Analytics", desc: "Dashboard for progress & KPIs." },
  ];
  return (
    <section id="features" className="container mx-auto px-4 py-16">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold">Everything you need</h2>
        <p className="mt-2 text-black/70">Ship an end‑to‑end hackathon experience from discovery to submission.</p>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <motion.div key={it.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <Card className="rounded-2xl">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="p-2 rounded-xl bg-black/5">{it.icon}</div>
                <CardTitle>{it.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-black/70">{it.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Timeline() {
  const steps = [
    { t: "Registration", d: "Team formation & profile setup" },
    { t: "Shortlisting", d: "Idea screening by mentors" },
    { t: "Prototype", d: "Build & iterative feedback" },
    { t: "Finale", d: "Present to jury" },
  ];
  return (
    <section id="timeline" className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold">Timeline</h2>
      <div className="mt-8 grid md:grid-cols-4 gap-4">
        {steps.map((s, i) => (
          <Card key={s.t} className="rounded-2xl">
            <CardHeader>
              <Badge variant="secondary">Phase {i + 1}</Badge>
              <CardTitle className="mt-2">{s.t}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-black/70">{s.d}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function Team() {
  const people = [
    { name: "Anika Sharma", role: "Program Manager" },
    { name: "Rahul Verma", role: "Tech Lead" },
    { name: "Ishita Sen", role: "Design Lead" },
    { name: "Aarav Iyer", role: "Community" },
  ];
  return (
    <section id="team" className="container mx-auto px-4 py-16">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold">Meet the team</h2>
          <p className="text-black/70 mt-2">Organizers & mentors supporting your journey.</p>
        </div>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="hidden md:inline-flex items-center gap-2 text-sm text-black/70 hover:text-black">
          <Github className="h-4 w-4" /> View on GitHub
        </a>
      </div>
      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        {people.map((p) => (
          <Card key={p.name} className="rounded-2xl">
            <CardContent className="pt-6">
              <div className="h-28 w-28 rounded-2xl bg-black/5 mx-auto" />
              <div className="text-center mt-4">
                <div className="font-semibold">{p.name}</div>
                <div className="text-sm text-black/60">{p.role}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

function IdeaForm({ compact = false }: { compact?: boolean }) {
  const [fileName, setFileName] = useState("");
  return (
    <form className="grid gap-4">
      <div className="grid md:grid-cols-2 gap-4">
        <Input placeholder="Team Name" required />
        <Input placeholder="Email" type="email" required />
      </div>
      <Input placeholder="Project Title" required />
      <Textarea placeholder="Problem statement / Solution overview" rows={compact ? 4 : 6} required />
      <div className="grid md:grid-cols-3 gap-4">
        <Input placeholder="Domain (e.g., Health, FinTech)" />
        <Input placeholder="Team Size" type="number" min={1} />
        <label className="flex items-center gap-3 text-sm border rounded-xl px-3 py-2 cursor-pointer">
          <Upload className="h-4 w-4" />
          <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
          <span>{fileName || "Attach PDF/ZIP (optional)"}</span>
        </label>
      </div>
      <div className="flex items-center gap-2 text-sm text-black/60">
        <Check className="h-4 w-4" /> I agree to the terms & privacy policy
      </div>
      <Button className="rounded-2xl">Submit Idea</Button>
    </form>
  );
}

function SubmitSection() {
  return (
    <section id="submit" className="container mx-auto px-4 py-16">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-3xl font-bold">Submit your idea</h2>
          <p className="mt-2 text-black/70">Fill out the form and upload supporting files. You will receive a confirmation email with a tracking link.</p>
          <Card className="mt-6 rounded-2xl">
            <CardHeader>
              <CardTitle>Idea Submission</CardTitle>
            </CardHeader>
            <CardContent>
              <IdeaForm />
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4">
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc ml-5 text-sm text-black/70 space-y-2">
                <li>Clearly define the problem and target users.</li>
                <li>Outline architecture, tech stack, and feasibility.</li>
                <li>Respect IP and data privacy rules.</li>
                <li>Attach decks, prototypes, or repo links if available.</li>
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Domains</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {"Health FinTech EduTech Agri Cyber Mobility".split(" ").map((d) => (
                <Badge key={d} variant="secondary" className="rounded-xl">{d}</Badge>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="container mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold">Frequently asked questions</h2>
      <Accordion type="single" collapsible className="mt-6">
        <AccordionItem value="item-1">
          <AccordionTrigger>How are ideas evaluated?</AccordionTrigger>
          <AccordionContent>Ideas are scored on impact, feasibility, innovation, and presentation by mentors/jury.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Can we update our submission?</AccordionTrigger>
          <AccordionContent>Yes, you can resubmit new versions until the prototype deadline.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>What is the team size?</AccordionTrigger>
          <AccordionContent>2–6 members are recommended. Solo participation is allowed for ideation.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-3xl font-bold">Contact us</h2>
          <p className="mt-2 text-black/70">We’re here to help with registrations, mentorship, or technical support.</p>
          <div className="mt-6 space-y-3 text-sm text-black/70">
            <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> help@novahack.org</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 90000 00000</div>
          </div>
        </div>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Send a message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Input placeholder="Your Name" required />
                <Input type="email" placeholder="Email" required />
              </div>
              <Input placeholder="Subject" />
              <Textarea rows={5} placeholder="How can we help?" />
              <Button className="rounded-2xl">Send</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Dashboard() {
  const kpis = [
    { k: "Teams", v: 128 },
    { k: "Ideas", v: 342 },
    { k: "Shortlisted", v: 28 },
    { k: "Mentors", v: 16 },
  ];
  const daily = useMemo(
    () => [
      { d: "Mon", ideas: 18, reviews: 2 },
      { d: "Tue", ideas: 35, reviews: 6 },
      { d: "Wed", ideas: 52, reviews: 7 },
      { d: "Thu", ideas: 64, reviews: 8 },
      { d: "Fri", ideas: 80, reviews: 11 },
      { d: "Sat", ideas: 56, reviews: 9 },
      { d: "Sun", ideas: 37, reviews: 5 },
    ],
    []
  );
  return (
    <section id="dashboard" className="container mx-auto px-4 py-16">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-bold">Organizer Dashboard</h2>
          <p className="mt-2 text-black/70">Track submissions, reviews, and engagement.</p>
        </div>
        <Tabs defaultValue="overview" className="hidden md:block">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div className="mt-6 grid md:grid-cols-4 gap-4">
        {kpis.map((x) => (
          <Card key={x.k} className="rounded-2xl">
            <CardHeader>
              <CardTitle className="text-base">{x.k}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{x.v}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid lg:grid-cols-2 gap-4">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Ideas per day</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="d" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="ideas" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Reviews per day</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="d" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="reviews" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  const scrollTo = useScrollTo();
  return (
    <footer className="mt-16 border-t">
      <div className="container mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-2 font-semibold"><Rocket className="h-5 w-5" /> NovaHack</div>
          <p className="text-sm text-black/60 mt-2">An open starter kit for hackathons and innovation challenges.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="space-y-2">
            <div className="font-semibold">Product</div>
            {nav.slice(0, 4).map((n) => (
              <button key={n.id} onClick={() => scrollTo(n.id)} className="block text-left text-black/60 hover:text-black">{n.label}</button>
            ))}
          </div>
          <div className="space-y-2">
            <div className="font-semibold">Resources</div>
            <a className="block text-black/60 hover:text-black" href="#faq">FAQ</a>
            <a className="block text-black/60 hover:text-black" href="#contact">Contact</a>
            <a className="block text-black/60 hover:text-black" href="#submit">Guidelines</a>
          </div>
        </div>
        <div className="text-sm text-black/60">
          © {new Date().getFullYear()} NovaHack. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function AuthForm({ mode = "signin" as "signin" | "signup" }) {
  return (
    <form className="grid gap-4">
      {mode === "signup" && (
        <div className="grid md:grid-cols-2 gap-4">
          <Input placeholder="First name" />
          <Input placeholder="Last name" />
        </div>
      )}
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      {mode === "signup" && <Input type="password" placeholder="Confirm password" />}
      <Button className="rounded-2xl w-full">{mode === "signup" ? "Create account" : "Sign in"}</Button>
      <p className="text-xs text-black/60">
        By continuing you agree to our Terms & Privacy.
      </p>
    </form>
  );
}

export default function App() {
  const [authOpen, setAuthOpen] = useState(false);
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar onOpenAuth={() => setAuthOpen(true)} />
      <main>
        <Hero />
        <Features />
        <Timeline />
        <Team />
        <SubmitSection />
        <FAQ />
        <Contact />
        <Dashboard />
      </main>
      <Footer />

      {/* Auth dialog */}
      <Dialog open={authOpen} onOpenChange={setAuthOpen}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Welcome back</DialogTitle>
          </DialogHeader>
          <AuthForm mode="signin" />
        </DialogContent>
      </Dialog>
    </div>
  );
}
