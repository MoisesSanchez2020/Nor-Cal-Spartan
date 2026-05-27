import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  HardHat,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import React from "react";

const services = [
  {
    title: "Commercial Scaffolding",
    desc: "Engineered access solutions for multi-story buildings, tenant improvements, exterior repairs, and large-scale construction.",
  },
  {
    title: "Residential Scaffolding",
    desc: "Clean, safe, and efficient scaffold systems for homes, remodels, painting, roofing, siding, and exterior access.",
  },
  {
    title: "Installation, Rental & Dismantle",
    desc: "Complete scaffold support from planning and delivery to erection, rental duration, and safe dismantle.",
  },
  {
    title: "Safety & Compliance Support",
    desc: "Built around OSHA-minded safety practices, jobsite access requirements, tie-ins, netting, and project coordination.",
  },
];

const stats = [
  ["24 HR", "Quote Turnaround"],
  ["Bay Area+", "Regional Coverage"],
  ["OSHA", "Safety-Minded Systems"],
  ["1 Team", "Merged Strength"],
];

const projects = [
  "High-rise exterior access scaffold with netting and safe working platforms",
  "Residential remodel scaffold for painters, roofers, and exterior contractors",
  "Commercial building access system with loading zones and coordinated delivery",
  "Industrial-style scaffold setup with strong site logistics and safety planning",
];

export default function NorCalSpartanWebsiteConcept() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-600 shadow-lg shadow-red-600/30">
              <HardHat className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-black tracking-tight">
                NOR-CAL SPARTAN
              </p>
              <p className="text-xs uppercase tracking-[0.35em] text-zinc-400">
                Scaffold Systems
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-zinc-300 md:flex">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#safety" className="hover:text-white">
              Safety
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="tel:9162495437"
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold text-white hover:bg-white/10"
            >
              Call Now
            </a>
            <a
              href="#quote"
              className="rounded-full bg-red-600 px-5 py-2 text-sm font-black text-white shadow-lg shadow-red-600/30 hover:bg-red-500"
            >
              Get Quote
            </a>
          </div>
          <Menu className="h-7 w-7 md:hidden" />
        </div>
      </header>

      <section className="relative overflow-hidden pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(220,38,38,0.28),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.12),transparent_25%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:44px_44px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm font-bold text-red-200">
              <ShieldCheck className="h-4 w-4" />
              Two trusted scaffold teams. One stronger brand.
            </div>

            <h1 className="max-w-5xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
              Built Strong. <span className="text-red-500">Built Safe.</span>{" "}
              Built Spartan.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
              Nor-Cal Spartan brings together regional scaffold experience,
              reliable crews, and safety-first systems for residential,
              commercial, and industrial construction across Northern
              California.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a
                id="quote"
                href="#contact"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-red-600 px-7 py-4 text-base font-black text-white shadow-2xl shadow-red-600/25 hover:bg-red-500"
              >
                Request a 24-Hour Quote
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-7 py-4 text-base font-black text-white hover:bg-white/10"
              >
                View Project Capabilities
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {stats.map(([number, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur"
                >
                  <p className="text-2xl font-black text-white">{number}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-5 rounded-[3rem] bg-red-600/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-900 shadow-2xl">
              <div className="aspect-[4/5] bg-[linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.85)),url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="rounded-3xl border border-white/10 bg-black/55 p-5 backdrop-blur-xl">
                  <p className="text-sm font-black uppercase tracking-[0.28em] text-red-300">
                    Featured Capability
                  </p>
                  <p className="mt-2 text-2xl font-black">
                    Full-service scaffold planning, erection, rental, and
                    dismantle.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      "Tie-ins",
                      "Netting",
                      "Access",
                      "Rental",
                      "Dismantle",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              What we do
            </p>
            <h2 className="mt-3 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">
              Scaffold services that look professional before the crew even
              arrives.
            </h2>
          </div>
          <p className="max-w-md text-zinc-400">
            The new website should make contractors feel: “these people are
            organized, safe, fast, and ready for serious projects.”
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 hover:bg-white/[0.07]"
            >
              <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-2xl bg-red-600/15 text-red-400">
                {[Building2, HardHat, Truck, ShieldCheck][index] &&
                  React.createElement(
                    [Building2, HardHat, Truck, ShieldCheck][index],
                    { className: "h-7 w-7" },
                  )}
              </div>
              <h3 className="text-xl font-black">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="safety" className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-[linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.75)),url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center p-8 min-h-[440px] flex items-end">
            <div className="rounded-3xl bg-black/60 p-6 backdrop-blur-xl border border-white/10">
              <p className="text-4xl font-black">Safety is the brand.</p>
              <p className="mt-3 text-zinc-300">
                Every message, photo, project card, and CTA should communicate
                confidence and control.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              Safety-first positioning
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
              A website built to win jobs before the first phone call.
            </h2>
            <div className="mt-8 grid gap-4">
              {[
                "Clear 24-hour quote promise with direct call, email, and form capture.",
                "Project gallery organized by commercial, residential, industrial, and specialty access.",
                "Safety credibility: OSHA-compliant language, jobsite coordination, tie-ins, netting, access, and crew standards.",
                "Professional service-area map: Bay Area, Sacramento, Central Valley, Reno, and Northern California.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-zinc-950/70 p-4"
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-red-500" />
                  <p className="text-zinc-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-7xl px-5 py-20">
        <div className="mb-10 text-center">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
            Project gallery
          </p>
          <h2 className="mx-auto mt-3 max-w-4xl text-4xl font-black tracking-tight md:text-6xl">
            Use real jobsite photos to make the company look bigger, sharper,
            and more trustworthy.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={project}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900"
            >
              <div
                className={`h-72 bg-cover bg-center transition duration-700 group-hover:scale-105 ${index % 2 === 0 ? "bg-[url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop')]" : "bg-[url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop')]"}`}
              />
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-red-400">
                  Project Type {index + 1}
                </p>
                <h3 className="mt-2 text-2xl font-black">{project}</h3>
                <p className="mt-3 text-zinc-400">
                  Replace this placeholder with the real Nor-Cal Spartan
                  scaffold images for maximum trust and sales impact.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-red-600">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.3em] text-red-100">
              Contractor-ready
            </p>
            <h2 className="mt-2 text-4xl font-black tracking-tight text-white md:text-6xl">
              Need scaffold pricing fast?
            </h2>
            <p className="mt-4 max-w-2xl text-lg font-medium text-red-50">
              Upload plans, photos, address, dimensions, and access notes.
              Nor-Cal Spartan responds with a clear scope and quote.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-5 text-lg font-black text-red-700 shadow-xl hover:bg-red-50"
          >
            Start a Quote
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-red-500">
              Contact
            </p>
            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-6xl">
              Let’s build the next-level digital presence.
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-400">
              The merged brand should feel premium, organized, safety-driven,
              and ready for serious contractors. This concept can become the new
              homepage, proposal landing page, and quote engine.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <Phone className="h-5 w-5 text-red-500" />
                <span className="font-bold">Primary phone / quote line</span>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <Mail className="h-5 w-5 text-red-500" />
                <span className="font-bold">quotes@norcalspartan.com</span>
              </div>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <MapPin className="h-5 w-5 text-red-500" />
                <span className="font-bold">
                  Bay Area • Sacramento • Central Valley • Reno
                </span>
              </div>
            </div>
          </div>

          <form className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl">
            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-red-500"
                placeholder="Name"
              />
              <input
                className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-red-500"
                placeholder="Company"
              />
              <input
                className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-red-500"
                placeholder="Phone"
              />
              <input
                className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-red-500"
                placeholder="Email"
              />
            </div>
            <input
              className="mt-4 w-full rounded-2xl border border-white/10 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-red-500"
              placeholder="Project address"
            />
            <textarea
              className="mt-4 min-h-36 w-full rounded-2xl border border-white/10 bg-zinc-950 px-4 py-4 text-white outline-none focus:border-red-500"
              placeholder="Tell us about the scaffold scope, height, access, dates, photos, plans, or bid deadline."
            />
            <button
              type="button"
              className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-red-600 px-7 py-5 text-lg font-black text-white shadow-xl shadow-red-600/20 hover:bg-red-500"
            >
              Submit Quote Request
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black px-5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-2xl font-black">NOR-CAL SPARTAN</p>
            <p className="mt-1 text-sm text-zinc-500">
              Scaffold Systems • Built Strong. Built Safe. Built Spartan.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm font-bold text-zinc-400">
            <span>Commercial</span>
            <span>•</span>
            <span>Residential</span>
            <span>•</span>
            <span>Rental</span>
            <span>•</span>
            <span>Dismantle</span>
            <span>•</span>
            <span>Safety</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
