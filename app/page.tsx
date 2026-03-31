"use client";

import { useState } from "react";

export default function HomePage() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const [activeTab, setActiveTab] = useState<"robotics" | "consulting">("robotics");

  const roboticsServices = [
    {
      title: "Autonomous Patrol",
      description:
        "Robotic patrol for construction, warehouse, and energy sites with continuous coverage and minimal human intervention.",
    },
    {
      title: "Monitoring & Alerts",
      description:
        "Real-time detection, alerts, and remote oversight across large or distributed environments.",
    },
    {
      title: "Data Layer",
      description:
        "Structured data, reporting, and analytics for security, compliance, and operational visibility.",
    },
  ];

  const consultingServices = [
    {
      title: "Revenue Architecture",
      description:
        "Design pricing systems that reflect real usage, capacity, and customer behavior.",
    },
    {
      title: "Revenue Diagnostics",
      description:
        "Identify where revenue is being left on the table across segments and plans.",
    },
    {
      title: "Tier Design",
      description:
        "Restructure plans and benefits to improve conversion and yield per customer.",
    },
  ];

  const activeServices = activeTab === "robotics" ? roboticsServices : consultingServices;

  return (
    <div className="min-h-screen scroll-smooth bg-[#0c0c0d] text-[#e7e5e4] selection:bg-[#c8a96b]/30">
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0c0c0d]/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-sm font-medium tracking-[0.16em] text-[#f4efe7]">SHA ANALYTICA</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#d4b78f]/80">
              systems · intelligence · execution
            </div>
          </div>

          <nav className="hidden gap-8 text-xs text-white/50 md:flex">
            <button type="button" onClick={() => scrollToSection("platform")} className="cursor-pointer transition hover:text-[#d8bb82]">Platform</button>
            <button type="button" onClick={() => scrollToSection("services")} className="cursor-pointer transition hover:text-[#d8bb82]">Services</button>
            <button type="button" onClick={() => scrollToSection("system-flow")} className="cursor-pointer transition hover:text-[#d8bb82]">System Flow</button>
            <button type="button" onClick={() => scrollToSection("about")} className="cursor-pointer transition hover:text-[#d8bb82]">About</button>
            <button type="button" onClick={() => scrollToSection("contact")} className="cursor-pointer transition hover:text-[#d8bb82]">Contact</button>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-6 py-28">
          <div className="max-w-3xl">
            <div className="mb-6 text-[11px] uppercase tracking-[0.35em] text-[#d4b78f]/80">
              Relentless by design
            </div>

            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#f7f4ef] sm:text-5xl lg:text-6xl">
              Intelligence applied to
              <br /> real-world systems
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/60">
              Sha Analytica operates across two domains: autonomous monitoring for physical infrastructure, and revenue optimization for membership businesses. Both are driven by the same principle—improving systems that are underperforming.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToSection("platform")}
                className="cursor-pointer border border-[#d4b78f]/40 px-5 py-3 text-sm text-[#f4efe7] transition hover:border-[#e8cfa3] hover:bg-[#c8a96b]/8"
              >
                Explore platform
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="cursor-pointer bg-gradient-to-r from-[#d8bb82] to-[#e8cfa3] px-5 py-3 text-sm font-medium text-black transition hover:bg-[#ead3a8]"
              >
                Book consultation
              </button>
            </div>
          </div>
        </section>

        <section id="platform" className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/10 px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#d4b78f]/80">
                Platform
              </div>
              <h2 className="mt-4 text-3xl font-semibold text-[#f7f4ef]">
                Two applications, one system lens
              </h2>
              <p className="mt-5 leading-7 text-white/60">
                Whether operating physical sites or optimizing revenue models, the work is the same: identify inefficiencies, apply intelligence, and redesign systems for performance.
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-2xl border border-[#d4b78f]/20 bg-white/[0.025] p-6 backdrop-blur-sm">
                <div className="text-xs text-[#d4b78f]/80">01</div>
                <div className="mt-2 font-medium text-[#f4efe7]">Robotic Monitoring</div>
                <p className="mt-3 text-sm text-white/60">
                  Autonomous patrol, monitoring, and alerts across physical environments.
                </p>
              </div>

              <div className="rounded-2xl border border-[#d4b78f]/20 bg-white/[0.025] p-6 backdrop-blur-sm">
                <div className="text-xs text-[#d4b78f]/80">02</div>
                <div className="mt-2 font-medium text-[#f4efe7]">Revenue Optimization</div>
                <p className="mt-3 text-sm text-white/60">
                  Pricing systems, plan design, and monetization strategy for membership models.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/10 px-6 py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-[#d4b78f]/80">Services</div>
              <h2 className="mt-3 text-3xl font-semibold text-[#f7f4ef]">Two operating fronts</h2>
            </div>

            <div className="flex border border-[#d4b78f]/20 bg-white/[0.025] text-xs backdrop-blur-sm">
              <button
                onClick={() => setActiveTab("robotics")}
                className={`px-4 py-2 transition ${
                  activeTab === "robotics"
                    ? "bg-gradient-to-r from-[#d8bb82] to-[#e8cfa3] text-black"
                    : "text-white/50 hover:text-[#f4efe7]"
                }`}
              >
                Robotics
              </button>
              <button
                onClick={() => setActiveTab("consulting")}
                className={`px-4 py-2 transition ${
                  activeTab === "consulting"
                    ? "bg-gradient-to-r from-[#d8bb82] to-[#e8cfa3] text-black"
                    : "text-white/50 hover:text-[#f4efe7]"
                }`}
              >
                Consulting
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {activeServices.map((s) => (
              <div key={s.title} className="rounded-2xl border border-[#d4b78f]/20 bg-white/[0.025] p-6 backdrop-blur-sm transition hover:border-[#e8cfa3]/40 hover:bg-white/[0.03]">
                <div className="font-medium text-[#f4efe7]">{s.title}</div>
                <p className="mt-3 text-sm text-white/60">{s.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="system-flow" className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/10 px-6 py-20">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-[#d4b78f]/80">System Flow</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#f7f4ef]">
              From signal to action
            </h2>
            <p className="mt-5 leading-7 text-white/60">
              The operating model is simple: capture better information, structure it, and turn it into decisions that improve performance.
            </p>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-5">
            {[
              ["01", "Capture", "Robots, sensors, and site or business data generate live inputs."],
              ["02", "Structure", "Signals are organized into usable events, metrics, and operating context."],
              ["03", "Analyze", "Patterns, exceptions, and inefficiencies are surfaced quickly."],
              ["04", "Alert", "The right people get the right information at the right time."],
              ["05", "Act", "Operators respond faster and systems perform better over time."],
            ].map(([num, title, body]) => (
              <div key={title} className="rounded-2xl border border-[#d4b78f]/20 bg-white/[0.025] p-5 backdrop-blur-sm">
                <div className="text-xs text-[#d4b78f]/80">{num}</div>
                <div className="mt-3 text-lg font-medium text-[#f4efe7]">{title}</div>
                <p className="mt-3 text-sm leading-7 text-white/60">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/10 px-6 py-20">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-[0.3em] text-[#d4b78f]/80">About</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#f7f4ef]">
              Systems that should work, but don’t
            </h2>
            <p className="mt-6 leading-7 text-white/60">
              Many environments—whether physical sites or revenue systems—underperform because they were not designed with real usage in mind. Sha Analytica focuses on identifying these gaps and rebuilding systems that operate with clarity, efficiency, and measurable output.
            </p>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 border-t border-white/10 px-6 py-20">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-[#d4b78f]/80">Contact</div>
            <h2 className="mt-4 text-3xl font-semibold text-[#f7f4ef]">
              Start with a problem
            </h2>
            <p className="mt-6 leading-7 text-white/60">
              Whether it’s a site that needs monitoring or a business model that isn’t monetizing correctly, we can identify where the system breaks—and how to fix it.
            </p>

            <a href="mailto:hello@shaanalytica.com" className="mt-8 inline-block text-sm text-[#d8bb82] transition hover:text-[#e2c894]">
              hello@shaanalytica.com
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
