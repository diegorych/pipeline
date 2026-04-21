import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Users, ServerCrash, Hourglass, type LucideIcon } from "lucide-react";
import { OurWorkSection } from "@/components/sections/OurWorkSection";
import { OurProcessSection } from "@/components/sections/OurProcessSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { CTASection } from "@/components/sections/CTASection";
import { FloatingGradient } from "@/components/ui/floating-gradient";

const Home2 = () => {
  return (
    <div className="relative bg-white text-[#1a1a1a] font-dm-sans min-h-screen">
      {/* Gradient background - static behind hero */}
      <div className="absolute top-0 inset-x-0 h-screen z-0 pointer-events-none">
        <FloatingGradient />
      </div>
      <div className="relative">
        <div className="relative z-10">
          {/* Nav */}
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.9 }}
            className="fixed top-0 inset-x-0 z-[100] bg-white/90 backdrop-blur-md border-b border-black/5">
            <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
              <img
                src="/lovable-uploads/logo-black.png"
                alt="Pipeline.app"
                className="h-7 w-auto" />

              <div className="hidden md:flex items-center gap-8">
                <a href="#" className="text-sm text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors">About</a>
                <a href="#" className="text-sm text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors">Services</a>
                <a href="#" className="text-sm text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors">Projects</a>
                <button className="bg-[#fe4167] text-white text-sm font-medium px-6 py-2.5 rounded-full flex items-center gap-2 hover:bg-[#e33a5c] transition-colors">
                  Let's talk <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.nav>

          {/* Hero */}
          <section className="relative z-10 flex flex-col justify-center items-center min-h-screen px-6 pt-16 text-center bg-transparent overflow-hidden">
            <div className="max-w-7xl w-full">
              {/* Caption */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-[#1a1a1a]/5 border border-[#1a1a1a]/10 rounded-full px-5 py-2 text-sm tracking-[0.2em] uppercase text-[#1a1a1a]/50 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#fe4167]" />
                Helping Christians Non-Profits
              </motion.p>

              {/* Hero text with videos first, then text */}
              <div className="font-baskervville leading-[1.05] tracking-[-0.03em]">
                <div className="flex items-center justify-center gap-[0.4em] flex-nowrap whitespace-nowrap text-[clamp(2rem,6.5vw,120px)]">
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.0 }} className="font-normal">Leverage technology</motion.span>
                  <motion.video initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }} src="https://videos.pexels.com/video-files/6646618/6646618-sd_640_360_30fps.mp4" autoPlay muted loop playsInline className="h-[1.1em] w-[2.2em] rounded-full object-cover inline-block shrink-0" />
                </div>
                <div className="flex items-center justify-center gap-[0.4em] flex-nowrap whitespace-nowrap text-[clamp(2rem,6.5vw,120px)]">
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.1 }} className="font-normal">and AI</motion.span>
                  <motion.video initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }} src="https://videos.pexels.com/video-files/4053228/4053228-sd_640_360_25fps.mp4" autoPlay muted loop playsInline className="h-[1.1em] w-[2.2em] rounded-full object-cover inline-block shrink-0" />
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.2 }} className="font-normal">to maximize</motion.span>
                </div>
                <div className="flex items-center justify-center gap-[0.4em] flex-nowrap whitespace-nowrap text-[clamp(2rem,6.5vw,120px)]">
                  <motion.video initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} transition={{ duration: 0.7, delay: 0.7, ease: "easeOut" }} src="https://videos.pexels.com/video-files/6860419/6860419-sd_640_360_25fps.mp4" autoPlay muted loop playsInline className="h-[1.1em] w-[2.2em] rounded-full object-cover inline-block" />
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.3 }} className="italic font-normal">mission impact.</motion.span>
                </div>
              </div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.5 }}
                className="text-xl mt-10 md:text-xl text-muted-foreground">

                Mission-first technology. Built to scale impact.
              </motion.p>

              {/* Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.7 }}
                className="flex items-center justify-center gap-6 mt-14">
                <button className="bg-[#fe4167] text-white text-lg font-medium px-10 py-4 rounded-full flex items-center gap-2 hover:bg-[#e33a5c] transition-colors">
                  Book a Free Discovery Call <ArrowRight className="w-4 h-4" />
                </button>
                <a href="#" className="text-base text-[#1a1a1a]/50 hover:text-[#1a1a1a] transition-colors flex items-center gap-1">
                  Explore what we do <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            </div>

            {/* Keep scrolling indicator */}
            


















          </section>

          {/* Logo Carousel */}
          <LogoCarousel />

          {/* Purpose Section */}
          <PurposeSection />
        </div>
      </div>

      {/* From here on, gradient is gone */}
      <div className="relative z-10">
        {/* The Challenge */}
        <ProblemSection />

        {/* Founder Video Section */}
        <FounderVideoSection />

        {/* Our Process */}
        <OurProcessSection />

      {/* Our Work */}
      <OurWorkSection />

      {/* Social Proof */}
      <SocialProofSection />

      {/* CTA — anchor #calendar for deep links */}
      <div id="calendar" className="scroll-mt-24">
        <CTASection />
      </div>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white/60 py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
            <div>
              <img
                  src="/lovable-uploads/f955f9a5-a3d4-47e1-be2d-d142ebee3ba9.png"
                  alt="Pipeline.app"
                  className="h-7 w-auto brightness-0 invert" />

              <p className="text-sm mt-3 text-white/40">Technology & AI for mission-driven organizations.</p>
            </div>
            <div className="flex items-center gap-8 text-sm">
              <a href="#" className="hover:text-white transition-colors">About</a>
              <a href="#" className="hover:text-white transition-colors">Services</a>
              <a href="#" className="hover:text-white transition-colors">Projects</a>
              <a href="mailto:hello@pipeline.app" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
            <p>© {new Date().getFullYear()} Pipeline. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
              <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
      </div>
    </div>);


};

const CLIENT_LOGOS = [
{ name: "LIFE", style: "font-bold text-2xl tracking-wider" },
{ name: "INTERNATIONAL", style: "text-sm tracking-[0.3em] uppercase" },
{ name: "△ EverRaise", style: "text-xl font-medium" },
{ name: "Mackinac Center", style: "text-xl italic font-baskervville" }];


function LogoCarousel() {
  // Duplicate logos for seamless infinite scroll
  const logos = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="py-12 overflow-hidden">
      <p className="text-sm tracking-[0.3em] uppercase text-[#1a1a1a]/40 text-center mb-8">[ Trusted Partners ]</p>
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <motion.div
          className="flex items-center gap-16 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear"
            }
          }}>

          {logos.map((logo, i) =>
          <span
            key={i}
            className={`text-[#1a1a1a]/30 shrink-0 select-none ${logo.style}`}>

              {logo.name}
            </span>
          )}
        </motion.div>
      </div>
    </section>);

}

function FounderVideoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const width = useTransform(scrollYProgress, [0, 0.4], ["100%", "80%"]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.4], [0, 24]);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 flex flex-col items-center">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="tracking-[0.3em] uppercase text-[#1a1a1a]/40 mb-10 text-sm font-normal text-center">

        [ Meet the Founder ]
      </motion.p>

      <motion.div
        style={{ width, borderRadius }}
        className="relative aspect-video overflow-hidden mx-auto bg-black">

        <iframe
          src="https://player.vimeo.com/video/1051181451?h=16599164e0&byline=0&title=0&portrait=0"
          className="absolute inset-0 w-full h-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen />

      </motion.div>
    </section>);

}

const PROBLEM_CARDS: { icon: LucideIcon; title: string; description: string; duration: number }[] = [
{
  icon: Users,
  title: "Small Teams, Big Mission",
  description: "Lean teams wearing multiple hats—where donor management, comms, and reporting all compete for the same bandwidth.",
  duration: 3,
},
{
  icon: ServerCrash,
  title: "Outgrown Infrastructure",
  description: "Manual processes that worked at 100 donors break down at 1,000. The mission stalls while you troubleshoot.",
  duration: 3.5,
},
{
  icon: Hourglass,
  title: "Impact Left on the Table",
  description: "Every hour lost to inefficiency is an hour not advancing the Kingdom.",
  duration: 4,
}];


function ProblemSection() {
  return (
    <section className="py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm tracking-[0.3em] uppercase text-[#1a1a1a]/40 mb-6">
          [ The Challenge ]
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-baskervville text-[clamp(1.6rem,3.5vw,2.75rem)] max-w-2xl leading-[1.2] mb-14">
          Great missions are being <span className="italic">held back</span> by the tools meant to help them.
        </motion.h2>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PROBLEM_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * (i + 1) }}
              className="flex flex-col group"
            >
              <div className="flex items-center justify-center py-8">
                <motion.div
                  className="w-28 h-28 rounded-full bg-[#fe4167]/5 flex items-center justify-center"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: card.duration, repeat: Infinity, ease: "easeInOut" }}
                >
                  <card.icon className="w-12 h-12 text-[#fe4167]" strokeWidth={1.5} />
                </motion.div>
              </div>
              <div className="p-8 pt-6">
                <h3 className="font-baskervville text-2xl md:text-[1.75rem] leading-tight mb-3">{card.title}</h3>
                <p className="text-[#1a1a1a]/50 text-sm leading-relaxed">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>);
}

function PurposeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.6", "start 0.1"]
  });

  const boldWords = "We partner with mission-driven organizations to remove technology friction".split(" ");
  const italicWords = "—using modern tools and practical AI to bring clarity, streamline operations, and free you to focus on advancing your mission.".split(" ");

  const totalWords = boldWords.length + italicWords.length;

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-6">
      <div className="container mx-auto max-w-4xl">
        <p className="text-xs tracking-[0.3em] uppercase text-[#1a1a1a]/40 mb-10">
          [ Our Purpose ]
        </p>

        <h2 className="text-[clamp(1.8rem,4.5vw,3.5rem)] leading-[1.15] font-baskervville">
          {boldWords.map((word, i) => {
            const start = i / totalWords * 0.8;
            const end = start + 0.12;
            return <AnimatedWord key={`b-${i}`} word={word} scrollYProgress={scrollYProgress} range={[start, end]} bold />;
          })}
          {italicWords.map((word, i) => {
            const start = (boldWords.length + i) / totalWords * 0.8;
            const end = start + 0.12;
            return <AnimatedWord key={`i-${i}`} word={word} scrollYProgress={scrollYProgress} range={[start, end]} italic />;
          })}
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12">

          <button className="bg-[#fe4167] text-white text-lg font-dm-sans font-medium px-10 py-4 rounded-full flex items-center gap-2 hover:bg-[#e33a5c] transition-colors">
            Book a Free Discovery Call <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>);

}

function AnimatedWord({
  word,
  scrollYProgress,
  range,
  bold,
  italic






}: {word: string;scrollYProgress: any;range: [number, number];bold?: boolean;italic?: boolean;}) {
  const color = useTransform(
    scrollYProgress,
    range,
    bold ?
    ["rgba(26,26,26,0.15)", "rgba(26,26,26,1)"] :
    ["rgba(26,26,26,0.15)", "rgba(26,26,26,1)"]
  );

  return (
    <motion.span
      style={{ color }}
      className={`${bold ? "font-bold not-italic" : ""}${italic ? " italic" : ""}`}>

      {word}{" "}
    </motion.span>);

}

export default Home2;