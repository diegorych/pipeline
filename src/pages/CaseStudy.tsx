
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Puzzle, MousePointerClick, CalendarX, EyeOff, Megaphone, LayoutDashboard, BotMessageSquare, Inbox } from "lucide-react";
import caseStudyHero from "@/assets/case-study-hero.png";
import brand1 from "@/assets/everraise-brand-1.png";
import brand2 from "@/assets/everraise-brand-2.png";
import brand3 from "@/assets/everraise-brand-3.png";
import brand4 from "@/assets/everraise-brand-4.png";
import product1 from "@/assets/everraise-product-1.png";
import product2 from "@/assets/everraise-product-2.png";
import product3 from "@/assets/everraise-product-3.png";
import product4 from "@/assets/everraise-product-4.png";
import product5 from "@/assets/everraise-product-5.png";

import lifeIntlCover from "@/assets/life-intl-cover.png";
import mackinacHero from "@/assets/mackinac-hero.png";

const BRAND_IMAGES = [brand1, brand2, brand3];
const PRODUCT_IMAGES = [product1, product2, product3, product4, product5];

const CASE_STUDY = {
  title: "Building the Intelligent Supporter Infrastructure for Christian Missions",
  description:
    "EverRaise was built to address a structural challenge within Christian mission-driven organizations: how to grow impact without increasing operational complexity.",
  client: "EverRaise",
  duration: "6 months",
  category: "AI-powered engagement platform for Christian nonprofits",
};

const CaseStudy = () => {
  return (
    <div className="relative bg-white text-[#1a1a1a] font-dm-sans min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-[100] bg-white/90 backdrop-blur-md border-b border-black/5">
        <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
          <a href="/">
            <img
              src="/lovable-uploads/logo-black.png"
              alt="Pipeline.app"
              className="h-7 w-auto"
            />
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors">About</a>
            <a href="#" className="text-sm text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors">Services</a>
            <a href="#" className="text-sm text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors">Projects</a>
            <button className="bg-[#fe4167] text-white text-sm font-medium px-6 py-2.5 rounded-full flex items-center gap-2 hover:bg-[#e33a5c] transition-colors">
              Let's talk <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <section className="pt-32 md:pt-40 pb-12 px-6">
        <div className="container mx-auto max-w-5xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-baskervville text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.1] tracking-tight"
          >
            {CASE_STUDY.title}
          </motion.h1>


          {/* Metadata Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 pt-8 border-t border-black/10"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#1a1a1a]/40 mb-2">Client</p>
              <p className="text-sm text-[#1a1a1a]">{CASE_STUDY.client}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#1a1a1a]/40 mb-2">Duration</p>
              <p className="text-sm text-[#1a1a1a]">{CASE_STUDY.duration}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#1a1a1a]/40 mb-2">Category</p>
              <p className="text-sm text-[#1a1a1a]">{CASE_STUDY.category}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="px-6 pb-20"
      >
        <div className="container mx-auto max-w-7xl">
          <img src={caseStudyHero} alt="EverRaise platform dashboard" className="w-full aspect-video object-cover rounded-xl" />
        </div>
      </motion.section>



      {/* The Mission Section */}
      <section className="px-6 pb-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20"
          >
            {/* Left: Label + Title */}
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">01 / The Mission</p>
              <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight">
                Understanding the Vision
              </h2>
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                EverRaise is an initiative to design and build an AI-powered application that helps Christian nonprofits strengthen supporter engagement and operate with greater clarity and structure.
              </p>

              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                The project was born from a recurring pattern: many mission-driven organizations are rich in purpose, but limited by fragmented tools, manual processes, and reactive communication systems.
              </p>

              {/* Blockquote */}
              <blockquote className="border-l-[3px] border-[#1a1a1a] pl-8 py-6 bg-[#f7f7f7] rounded-r-lg">
                <p className="text-[#1a1a1a] text-lg md:text-xl font-baskervville leading-relaxed italic">
                  "If mission-driven organizations had access to intelligent engagement systems, they could multiply impact without multiplying complexity."
                </p>
              </blockquote>

            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6">
        <div className="border-t border-black/10" />
      </div>

      {/* The Challenge Section */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20"
          >
            {/* Left */}
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">02 / The Challenge</p>
              <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight">
                Complexity at Scale
              </h2>
            </div>

            {/* Right */}
            <div className="space-y-8">
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                Many Christian nonprofits operate with fragmented systems that break down as they grow:
              </p>

              {/* Challenge Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: Puzzle, label: "Fragmented Tools" },
                  { icon: MousePointerClick, label: "Manual Processes" },
                  { icon: CalendarX, label: "Inconsistent Follow-ups" },
                  { icon: EyeOff, label: "Limited Visibility" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 border border-black/10 rounded-lg px-5 py-4">
                    <item.icon className="w-5 h-5 text-[#1a1a1a]/40 shrink-0" />
                    <span className="text-sm text-[#1a1a1a]">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Missed Opportunities */}
              <div className="space-y-4">
                <h3 className="text-base font-medium text-[#1a1a1a]">Missed Opportunities</h3>
                <ul className="space-y-3">
                  {[
                    "A volunteer isn't followed up",
                    "A donor isn't re-engaged at the right time",
                    "A supporter's interest isn't recognized",
                    "Campaign momentum is lost",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[#1a1a1a]/60 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]/40 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6">
        <div className="border-t border-black/10" />
      </div>

      {/* Brand Images Gallery */}
      <section className="px-6 py-20">
        <div className="container mx-auto max-w-7xl flex flex-col gap-6">
          {BRAND_IMAGES.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, clipPath: i % 2 === 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0%)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-xl"
            >
              <img src={src} alt={`EverRaise brand ${i + 1}`} className="w-full object-cover rounded-xl" />
            </motion.div>
          ))}
        </div>
      </section>


      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6">
        <div className="border-t border-black/10" />
      </div>

      {/* The Solution Section */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">03 / The Solution</p>
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight mb-6">
              Building the Infrastructure
            </h2>
            <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed max-w-4xl mb-14">
              We designed and developed an AI-powered supporter engagement platform that enables nonprofits to launch automated campaigns, deploy mission-trained AI agents, and manage every interaction from one unified system.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: Megaphone,
                title: "Campaign Builder",
                description: "Launch personalized outreach with automated call and SMS flows—audiences, scripts, and triggers in one place.",
              },
              {
                icon: LayoutDashboard,
                title: "Campaign Dashboard",
                description: "Track every campaign in real time with centralized performance metrics and full visibility.",
              },
              {
                icon: BotMessageSquare,
                title: "AI Agent Configurator",
                description: "Train AI agents on your organization's knowledge, tone, and mission to engage supporters authentically.",
              },
              {
                icon: Inbox,
                title: "Unified Inbox",
                description: "Manage all supporter conversations in one place so no follow-up is ever missed.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group border border-black/10 rounded-2xl p-7 md:p-8 hover:border-black/15 transition-colors bg-white"
              >
                <div className="w-10 h-10 rounded-full bg-[#1B7A4A]/8 flex items-center justify-center mb-5 group-hover:bg-[#1B7A4A]/15 transition-colors">
                  <item.icon className="w-[18px] h-[18px] text-[#1B7A4A]" strokeWidth={1.8} />
                </div>
                <h3 className="font-baskervville text-xl md:text-[1.4rem] mb-3 leading-tight">{item.title}</h3>
                <p className="text-[#1a1a1a]/50 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Screenshots Gallery */}
      <section className="px-6 py-20">
        <div className="container mx-auto max-w-7xl flex flex-col gap-6">
          {PRODUCT_IMAGES.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, clipPath: i % 2 === 0 ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0 0% 0 0%)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-xl"
            >
              <img src={src} alt={`EverRaise product ${i + 1}`} className="w-full object-cover rounded-xl" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Outcome Section */}
      <section className="bg-[#1a1a1a] text-white px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">04 / The Outcome</p>
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight">
              Measurable Impact
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {[
              {
                metric: "+68%",
                title: "Supporter Engagement",
                description: "Automated, personalized outreach replaced manual follow-ups—resulting in significantly higher response and re-engagement rates across campaigns.",
              },
              {
                metric: "+45%",
                title: "Donor Reactivation",
                description: "AI-driven timing and messaging brought lapsed donors back into active giving cycles, recovering revenue that was previously lost.",
              },
              {
                metric: "-50%",
                title: "Operational Overhead",
                description: "Campaign setup, contact management, and follow-up processes were streamlined into a single platform—cutting manual work in half.",
              },
              {
                metric: "3x",
                title: "Campaign Throughput",
                description: "Organizations launched three times more campaigns with the same team size, scaling impact without scaling complexity.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border-b border-white/10 pb-8"
              >
                <p className="font-baskervville text-[clamp(3rem,6vw,5rem)] leading-none tracking-tight mb-2">{item.metric}</p>
                <h3 className="text-xl md:text-2xl font-medium mb-3">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#f7f7f7] px-6 py-24 md:py-32">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-baskervville text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.15] tracking-tight text-[#1a1a1a] mb-6">
              Building meaningful work — but limited by fragmented systems?
            </h2>
            <p className="text-[#1a1a1a]/50 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              We help mission-driven teams design AI-powered infrastructure that strengthens supporter relationships and unlocks sustainable growth.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/#calendar"
                className="inline-flex items-center gap-2 bg-[#fe4167] text-white text-lg font-medium px-10 py-4 rounded-full hover:bg-[#e33a5c] transition-colors"
              >
                Book a Discovery Call <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/"
                className="inline-flex items-center gap-2 border border-[#1a1a1a]/20 text-[#1a1a1a] text-sm font-medium px-7 py-3 rounded-full hover:border-[#1a1a1a]/40 transition-colors"
              >
                View More Work <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Related Case Studies */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12"
          >
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight mb-3">
              Related Case Studies
            </h2>
            <p className="text-[#1a1a1a]/50 text-base md:text-lg">
              Explore more mission-driven projects and platform builds
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                image: lifeIntlCover,
                category: "Education Platform",
                title: "Life International",
                description: "Multilingual training platform to equip global leaders",
                link: "/case-studies/life-international",
              },
              {
                image: mackinacHero,
                category: "Legal AI",
                title: "Mackinac Center",
                description: "AI-powered legal intelligence platform for public policy research",
                link: "/case-studies/mackinac",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="aspect-[4/3] rounded-xl mb-5 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#1a1a1a]/40 mb-2">{item.category}</p>
                <h3 className="font-baskervville text-lg md:text-xl mb-2">{item.title}</h3>
                <p className="text-[#1a1a1a]/50 text-sm leading-relaxed mb-4">{item.description}</p>
                <a href={item.link} className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1a1a1a] hover:gap-3 transition-all">
                  View Case Study <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white/60 py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
            <div>
              <img
                src="/lovable-uploads/logo-black.png"
                alt="Pipeline.app"
                className="h-7 w-auto brightness-0 invert"
              />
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
  );
};

export default CaseStudy;
