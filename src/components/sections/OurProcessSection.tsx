
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Search, Lightbulb, Sparkles } from "lucide-react";

const DAYS = [
  {
    day: "Day 1",
    icon: Search,
    title: "Understand",
    description:
      "Daniel immerses himself in your world—your mission, your team, your pain points. Through deep conversations and workflow mapping, he uncovers the real blockers and hidden opportunities.",
  },
  {
    day: "Day 2",
    icon: Lightbulb,
    title: "Architect",
    description:
      "With a clear diagnosis, Daniel designs the optimal technology strategy—selecting the right tools, prioritizing quick wins, and building a roadmap tailored to your resources and goals.",
  },
];

export function OurProcessSection() {
  return (
    <section className="py-20 md:py-28 px-6 bg-[#f8f7f4]">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="tracking-[0.3em] uppercase text-[#1a1a1a]/40 mb-4 text-sm font-normal"
        >
          [ Our Process ]
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-baskervville text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] max-w-3xl mb-4"
        >
          Let's understand what's holding{" "}
          <span className="italic text-[#1a1a1a]/50">your mission back.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[#1a1a1a]/50 text-base md:text-lg max-w-3xl mb-14 font-dm-sans"
        >
          Daniel spends two intensive days embedded with your team—listening, diagnosing, and
          architecting a technology strategy built around your unique mission.
        </motion.p>

        {/* Day cards side by side */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {DAYS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group relative bg-white rounded-2xl p-7 md:p-8 border border-black/5 hover:border-black/10 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs tracking-[0.2em] uppercase text-[#fe4167] font-dm-sans font-medium">
                    {step.day}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#fe4167]/5 flex items-center justify-center group-hover:bg-[#fe4167]/10 transition-colors">
                    <Icon className="w-4.5 h-4.5 text-[#fe4167]" strokeWidth={1.8} />
                  </div>
                </div>
                <h3 className="font-baskervville text-2xl md:text-[1.7rem] mb-3 leading-tight">
                  {step.title}
                </h3>
                <p className="text-[#1a1a1a]/50 text-sm leading-relaxed font-dm-sans">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>


        {/* Result card — visually distinct */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative bg-[#1a1a1a] text-white rounded-2xl p-8 md:p-10 mt-2 overflow-hidden"
        >
          {/* Subtle glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-[#fe4167]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#fe4167] flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-white" strokeWidth={1.8} />
                </div>
                <span className="text-xs tracking-[0.2em] uppercase text-white/50 font-dm-sans font-medium">
                  The Result
                </span>
              </div>
              <h3 className="font-baskervville text-2xl md:text-3xl mb-3 leading-tight">
                A clear roadmap & guided execution
              </h3>
              <p className="text-white/50 text-sm leading-relaxed font-dm-sans max-w-xl">
                You leave with a prioritized action plan you can start executing immediately—and
                ongoing support to make sure it actually happens. No guesswork, no wasted months.
              </p>
            </div>

          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <button className="bg-[#fe4167] text-white text-lg font-dm-sans font-medium px-10 py-4 rounded-full flex items-center gap-2 hover:bg-[#e33a5c] transition-colors">
            Book a Free Discovery Call <ArrowRight className="w-4 h-4" />
          </button>
          <span className="text-[#1a1a1a]/40 text-sm font-dm-sans">
            No commitment · 30-minute call
          </span>
        </motion.div>
      </div>
    </section>
  );
}
