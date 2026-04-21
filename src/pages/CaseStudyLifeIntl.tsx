
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Globe, BookOpen, Bot, Rocket, Wrench, Languages, MapPin, Headphones, Smartphone } from "lucide-react";
import caseStudyHero from "@/assets/life-intl-cover.png";
import caseStudyEverraise from "@/assets/case-study-hero.png";
import mackinacHero from "@/assets/mackinac-hero.png";
import lifeProduct5 from "@/assets/life-product-5.png";
import lifeProduct6 from "@/assets/life-product-6.png";
import lifeProduct7 from "@/assets/life-product-7.png";
import lifeProduct8 from "@/assets/life-product-8.png";
import lifeProduct9 from "@/assets/life-product-9.png";
import lifeProduct10 from "@/assets/life-product-10.png";
import lifeProduct11 from "@/assets/life-product-11.png";

const CASE_STUDY = {
  title: "Multiplying Global Impact Through a Multilingual Training Platform",
  client: "Life International",
  duration: "4 months",
  category: "AI-powered multilingual training platform for Christian nonprofits",
};

const CaseStudyLifeIntl = () => {
  return (
    <div className="relative bg-white text-[#1a1a1a] font-dm-sans min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-[100] bg-white/90 backdrop-blur-md border-b border-black/5">
        <div className="container mx-auto max-w-7xl px-6 flex items-center justify-between h-16">
          <a href="/">
            <img src="/lovable-uploads/logo-black.png" alt="Pipeline.app" className="h-7 w-auto" />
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
          <img src={caseStudyHero} alt="Life International platform" className="w-full aspect-video object-cover rounded-xl" />
        </div>
      </motion.section>

      {/* 01 / The Mission — only caption, custom title */}
      <section className="px-6 pb-16">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">01 / The Mission</p>
              <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight">
                Equipping Leaders Across Borders
              </h2>
            </div>
            <div className="space-y-8">
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                Life International exists to equip Christian leaders globally to proclaim and defend the sanctity of human life — from conception to natural death.
              </p>
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                Their strategy is local empowerment: train leaders so they can disciple their own communities sustainably. But physical books limited distribution, slowed translations, and created high operational cost per region.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6">
        <div className="border-t border-black/10" />
      </div>

      {/* 02 / The Problem */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 md:gap-20"
          >
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">02 / The Problem</p>
              <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight">
                Five Barriers to Global Reach
              </h2>
            </div>
            <div className="space-y-8">
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                Life International faced five structural constraints that prevented global scale:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: MapPin, label: "Physical Distribution Barriers" },
                  { icon: Languages, label: "High Translation Costs" },
                  { icon: Headphones, label: "Limited Audio Accessibility" },
                  { icon: BookOpen, label: "Search Friction in Dense Books" },
                  { icon: Globe, label: "No Digital Benchmarks" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 border border-black/10 rounded-lg px-5 py-4">
                    <item.icon className="w-5 h-5 text-[#1a1a1a]/40 shrink-0" />
                    <span className="text-sm text-[#1a1a1a]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strategic Goals */}
      <section className="px-6 pb-16">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-baskervville text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.15] tracking-tight mb-10">
              Strategic Goals
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { number: "1", title: "Reduce translation costs by 50–80%", desc: "Digitizing the curriculum enables dynamic updates and scalable language deployment." },
                { number: "2", title: "Establish growth benchmarks", desc: "Track outreach (DAU) and engaged users ('disciples') for the first time." },
                { number: "3", title: "Increase donations through launch momentum", desc: "Use the app launch to raise 10% of the annual budget by deepening engagement." },
              ].map((goal) => (
                <div key={goal.number} className="border border-black/10 rounded-2xl p-7">
                  <span className="w-9 h-9 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-sm font-medium mb-5">{goal.number}</span>
                  <p className="text-base font-medium text-[#1a1a1a] mb-2">{goal.title}</p>
                  <p className="text-[#1a1a1a]/50 text-sm leading-relaxed">{goal.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6 py-10">
        <div className="border-t border-black/10" />
      </div>

      {/* 03 / The Solution */}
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
              From Printed Pages to a Living Platform
            </h2>
            <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed max-w-4xl mb-20">
              We built a cross-platform reading application using a unified codebase, deployed across iOS, Android, and Web. The platform transforms static curriculum into a multilingual digital library, an AI-assisted learning companion, an audio-enabled training tool, and a scalable global distribution engine.
            </p>
          </motion.div>

          {/* Feature: Multilingual System */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#1B7A4A]/8 flex items-center justify-center">
                <Languages className="w-[18px] h-[18px] text-[#1B7A4A]" strokeWidth={1.8} />
              </div>
              <h3 className="font-baskervville text-2xl md:text-3xl">Multilingual System</h3>
            </div>
            <p className="text-[#1a1a1a]/50 text-sm leading-relaxed max-w-lg mb-8 ml-14">
              Full UI + content translation architecture enabling global access while reducing translation overhead.
            </p>
            <div className="flex flex-col gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }} className="overflow-hidden rounded-xl">
                <img src={lifeProduct5} alt="Life International — Reading view" className="w-full rounded-xl" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: 0.1 }} className="overflow-hidden rounded-xl">
                <img src={lifeProduct6} alt="Life International — Language selector" className="w-full rounded-xl" />
              </motion.div>
            </div>
          </motion.div>

          {/* Feature: Digital Reader */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#1B7A4A]/8 flex items-center justify-center">
                <BookOpen className="w-[18px] h-[18px] text-[#1B7A4A]" strokeWidth={1.8} />
              </div>
              <h3 className="font-baskervville text-2xl md:text-3xl">Digital Reader</h3>
            </div>
            <p className="text-[#1a1a1a]/50 text-sm leading-relaxed max-w-lg mb-8 ml-14">
              Clean, distraction-free reading experience optimized for long-form curriculum study.
            </p>
            <div className="flex flex-col gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }} className="overflow-hidden rounded-xl">
                <img src={lifeProduct7} alt="Life International — Training format" className="w-full rounded-xl" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: 0.1 }} className="overflow-hidden rounded-xl">
                <img src={lifeProduct8} alt="Life International — Color scheme settings" className="w-full rounded-xl" />
              </motion.div>
            </div>
          </motion.div>

          {/* Feature: AI Companion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-24"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#1B7A4A]/8 flex items-center justify-center">
                <Bot className="w-[18px] h-[18px] text-[#1B7A4A]" strokeWidth={1.8} />
              </div>
              <h3 className="font-baskervville text-2xl md:text-3xl">AI Companion</h3>
            </div>
            <p className="text-[#1a1a1a]/50 text-sm leading-relaxed max-w-lg mb-8 ml-14">
              Context-aware assistant with clickable citations that open exact referenced pages.
            </p>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }} className="overflow-hidden rounded-xl">
              <img src={lifeProduct11} alt="Life International — AI Chat" className="w-full rounded-xl" />
            </motion.div>
          </motion.div>

          {/* Feature: Highlights & Notes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#1B7A4A]/8 flex items-center justify-center">
                <BookOpen className="w-[18px] h-[18px] text-[#1B7A4A]" strokeWidth={1.8} />
              </div>
              <h3 className="font-baskervville text-2xl md:text-3xl">Highlights & Notes</h3>
            </div>
            <p className="text-[#1a1a1a]/50 text-sm leading-relaxed max-w-lg mb-8 ml-14">
              Readers can highlight passages and take notes, making study sessions personal and actionable.
            </p>
            <div className="flex flex-col gap-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }} className="overflow-hidden rounded-xl">
                <img src={lifeProduct9} alt="Life International — Highlights" className="w-full rounded-xl" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: 0.1 }} className="overflow-hidden rounded-xl">
                <img src={lifeProduct10} alt="Life International — Notes" className="w-full rounded-xl" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6 py-10">
        <div className="border-t border-black/10" />
      </div>

      {/* 04 / The Process */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">04 / The Process</p>
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight mb-14">
              Shipping Under Pressure
            </h2>
          </motion.div>

          <div className="relative pl-8 md:pl-10">
            {/* Vertical line */}
            <div className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px bg-black/10" />

            {[
              { icon: Rocket, title: "Deadline-Driven MVP", description: "Delivered under a fixed December 15 App Store release timeline." },
              { icon: Wrench, title: "Architecture Refactor", description: "Rebuilt AI multi-book context handling and optimized audio generation from page-level to sentence-level." },
              { icon: Globe, title: "Globalization-First Approach", description: "Implemented multilingual infrastructure across backend and frontend as a foundational system." },
              { icon: Smartphone, title: "Coordinated Store Launch", description: "Aligned technical readiness with Apple and Google submission requirements." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pb-12 last:pb-0"
              >
                {/* Dot */}
                <div className="absolute -left-8 md:-left-10 top-1 w-[22px] h-[22px] md:w-[30px] md:h-[30px] rounded-full bg-white border-2 border-[#1a1a1a]/20 flex items-center justify-center">
                  <item.icon className="w-3 h-3 md:w-4 md:h-4 text-[#1a1a1a]/60" strokeWidth={2} />
                </div>
                <h3 className="font-baskervville text-xl md:text-[1.4rem] mb-2 leading-tight">{item.title}</h3>
                <p className="text-[#1a1a1a]/50 text-sm leading-relaxed max-w-lg">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 / The Outcome */}
      <section className="bg-[#1a1a1a] text-white px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">05 / The Outcome</p>
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight">
              From Print to Global Scale
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {[
              { metric: "+38%", title: "Average Session Time", description: "AI-assisted search and audio playback deepened curriculum engagement." },
              { metric: "-62%", title: "Translation Cost per Language", description: "Digital deployment eliminated printing and reduced manual translation overhead." },
              { metric: "3x", title: "Faster Global Distribution", description: "New regions can now access curriculum instantly without shipping constraints." },
              { metric: "10%", title: "Annual Budget Raised at Launch", description: "The app launch directly contributed to fundraising objectives." },
              { metric: "1st", title: "Digital Growth Benchmarks", description: "Clear tracking of Daily Active Users and engaged readers enabled measurable outreach strategy." },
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
              Need to scale your mission globally — without scaling complexity?
            </h2>
            <p className="text-[#1a1a1a]/50 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              We help mission-driven teams design AI-powered infrastructure that multiplies impact across languages, platforms, and regions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/#calendar" className="inline-flex items-center gap-2 bg-[#fe4167] text-white text-lg font-medium px-10 py-4 rounded-full hover:bg-[#e33a5c] transition-colors">
                Book a Discovery Call <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/" className="inline-flex items-center gap-2 border border-[#1a1a1a]/20 text-[#1a1a1a] text-sm font-medium px-7 py-3 rounded-full hover:border-[#1a1a1a]/40 transition-colors">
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
              { image: caseStudyEverraise, category: "Nonprofit Tech", title: "EverRaise", description: "AI-powered supporter engagement platform for Christian nonprofits", link: "/case-studies/everraise" },
              { image: mackinacHero, category: "Legal AI", title: "Mackinac Center", description: "AI-powered legal intelligence platform for public policy research", link: "/case-studies/mackinac" },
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
              <img src="/lovable-uploads/logo-black.png" alt="Pipeline.app" className="h-7 w-auto brightness-0 invert" />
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

export default CaseStudyLifeIntl;
