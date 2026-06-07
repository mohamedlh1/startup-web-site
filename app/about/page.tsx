"use client";

import React from "react";
import Section from "@/components/Section";
import CTAButton from "@/components/CTAButton";
import { ShieldCheck, Users, Milestone, Award } from "lucide-react";

export default function AboutPage() {
  const pillars = [
    { title: "Scientific Integrity", desc: "Every model output must map directly to verifiable physical permittivity and meteorological algorithms." },
    { title: "Resource Conservation", desc: "We deploy crop intelligence specifically to prevent water table drops and excessive nitrate runoffs." },
    { title: "Open Research Standards", desc: "We provide agronomy researchers with open API sandboxes to study crop disease and microclimates." }
  ];

  const milestones = [
    { year: "2022", title: "Founding", desc: "Agrinex was established by a team of plant physiologists, LoRa hardware engineers, and ML PhDs." },
    { year: "2023", title: "IP68 Sensor Release", desc: "Deployed soil moisture probes across 10,000 hectares, verifying LoRaWAN mesh stability in extreme freezing storms." },
    { year: "2024", title: "Crop Copilot Launch", desc: "Introduced fine-tuned LLMs trained on agricultural data, achieving 91% pathogen classification scores." },
    { year: "2025", title: "Scale Deployment", desc: "Crossed 1,000+ connected farms globally, managing 2.4 million hectares of crop margins." }
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-sub-surface py-20 border-b border-outline-variant/30">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-4">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-on-surface mb-6 max-w-3xl leading-tight">
            Scientific Crop Data Integrity
          </h1>
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl leading-relaxed">
            Founded with a singular directive: to replace agricultural guesswork with robust physical data streams, securing global crop resilience under changing climate conditions.
          </p>
        </div>
      </section>

      {/* Philosophy Details */}
      <Section
        id="philosophy"
        bgType="default"
        tagline="Pillars of Operation"
        title="Securing Agriculture with Code and Science"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((item) => (
            <div key={item.title} className="hairline-border bg-surface-container-lowest p-8 rounded-lg shadow-sm flex flex-col justify-between">
              <div>
                <ShieldCheck className="w-8 h-8 text-primary mb-6" />
                <h3 className="text-xl font-bold tracking-tight text-on-surface mb-4">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Timeline Section */}
      <Section
        id="timeline"
        bgType="sub"
        tagline="Our Timeline"
        title="Pioneering Precision Farm Operating Systems"
      >
        <div className="max-w-3xl mx-auto space-y-12">
          {milestones.map((m, index) => (
            <div key={m.year} className="flex gap-6 md:gap-10 items-start">
              <div className="w-20 shrink-0 text-right">
                <span className="text-2xl font-bold text-primary block leading-none">{m.year}</span>
                <span className="text-[10px] text-text-secondary font-semibold uppercase tracking-widest mt-1 block">Milestone</span>
              </div>
              <div className="relative pl-6 md:pl-10 border-l border-outline-variant/60 pb-8 flex-1">
                {/* Visual node bullet */}
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-primary rounded-full border-2 border-background" />
                <h4 className="text-lg font-bold text-on-surface mb-2">{m.title}</h4>
                <p className="text-xs text-text-secondary leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Partner Logos */}
      <Section
        id="partners"
        bgType="default"
        tagline="Corporate Partners"
        title="Trusted by Leading Institutes and Growers"
        centeredTitle
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center items-center">
          <div className="p-4 hairline-border bg-surface-container-lowest rounded text-sm font-bold text-text-secondary tracking-widest uppercase">
            Ceres Agronomy
          </div>
          <div className="p-4 hairline-border bg-surface-container-lowest rounded text-sm font-bold text-text-secondary tracking-widest uppercase">
            Global Soil Labs
          </div>
          <div className="p-4 hairline-border bg-surface-container-lowest rounded text-sm font-bold text-text-secondary tracking-widest uppercase">
            Greenfield Co-op
          </div>
          <div className="p-4 hairline-border bg-surface-container-lowest rounded text-sm font-bold text-text-secondary tracking-widest uppercase">
            FAO Research Org
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="py-24 bg-sub-surface border-t border-outline-variant/30 text-center relative overflow-hidden bg-grid-pattern">
        <div className="max-w-3xl mx-auto px-6 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">
            Join the Agrinex Mission
          </h2>
          <p className="text-base text-text-secondary max-w-xl mx-auto leading-relaxed">
            We are always looking for growers, scientists, and software developers focused on securing the global food grid.
          </p>
          <div className="pt-4">
            <CTAButton variant="primary" href="/contact">
              Contact Our Team
            </CTAButton>
          </div>
        </div>
      </section>
    </div>
  );
}
