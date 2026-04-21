
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight, Scale, Search, FileText, Brain, MessageSquare, Bot, BookOpen, Highlighter, FolderOpen, Upload, Shield, Zap } from "lucide-react";
import mackinacHero from "@/assets/mackinac-hero.png";
import mackinacPhoto1 from "@/assets/mackinac-photo-1.png";
import mackinacPhoto2 from "@/assets/mackinac-photo-2.png";
import mackinacProduct1 from "@/assets/mackinac-product-1.png";
import mackinacProduct2 from "@/assets/mackinac-product-2.png";
import mackinacProduct3 from "@/assets/mackinac-product-3.png";
import mackinacProduct4 from "@/assets/mackinac-product-4.png";
import caseStudyHero from "@/assets/case-study-hero.png";
import lifeIntlCover from "@/assets/life-intl-cover.png";

const CASE_STUDY = {
  title: "Building the Legal Intelligence Layer for Public Policy",
  client: "Mackinac Center for Public Policy",
  duration: "6 Months",
  category: "Legal AI · RAG Architecture · Knowledge Systems",
};

const ACCENT = "#1B3A6B";

const CaseStudyMackinac = () => {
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
          <img src={mackinacHero} alt="Mackinac Center legal intelligence platform" className="w-full aspect-video object-cover rounded-xl" />
        </div>
      </motion.section>

      {/* 01 / The Mission */}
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
                Transforming Law Into Institutional Leverage
              </h2>
            </div>
            <div className="space-y-8">
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                Mackinac Center is the largest state-level think tank in the United States, focused on Michigan public policy. Their researchers operate at the intersection of legislation, rulings, and economic analysis — producing policy papers that influence public debate.
              </p>
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                As their legal corpus expanded, the goal became clear:
              </p>
              <blockquote className="border-l-[3px] border-[#1a1a1a] pl-8 py-6 bg-[#f7f7f7] rounded-r-lg">
                <p className="text-[#1a1a1a] text-lg md:text-xl font-baskervville leading-relaxed italic">
                  "Turn Michigan's law into a structured, AI-powered intelligence layer that accelerates research without compromising rigor."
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
                When Scale Slows Thinking
              </h2>
            </div>
            <div className="space-y-8">
              <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed">
                Michigan's legal ecosystem includes over 400,000 statutes and rulings. Researchers were navigating:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: FileText, label: "Fragmented Legal Databases" },
                  { icon: Search, label: "Manual Citation Verification" },
                  { icon: Scale, label: "Slow Cross-Referencing" },
                  { icon: Brain, label: "High Cognitive Load" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4 border border-black/10 rounded-lg px-5 py-4">
                    <item.icon className="w-5 h-5 text-[#1a1a1a]/40 shrink-0" />
                    <span className="text-sm text-[#1a1a1a]">{item.label}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <p className="text-[#1a1a1a]/60 text-base leading-relaxed">
                  Information was abundant. Synthesis was slow.
                </p>
                <p className="text-[#1a1a1a]/60 text-base leading-relaxed">
                  Search tools could retrieve documents — but they couldn't reason, cite, or support structured research workflows.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6 py-10">
        <div className="border-t border-black/10" />
      </div>

      {/* 03 / The Approach */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">03 / The Approach</p>
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight mb-6">
              Designing Infrastructure, Not a Chatbot
            </h2>
            <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed max-w-4xl mb-14">
              The objective wasn't to add AI as a feature. It was to architect a research system capable of understanding large-scale legal corpora, delivering traceable answers, and preserving institutional knowledge over time.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { icon: BookOpen, title: "Understanding Legal Corpora", description: "Structured ingestion and semantic indexing of 400,000+ Michigan statutes, rulings, and policy documents." },
              { icon: FileText, title: "Traceable Citations", description: "Every AI response is backed by direct, linked citations — enabling instant source verification." },
              { icon: FolderOpen, title: "Structured Research Projects", description: "Organized workspaces with version history, allowing researchers to build on previous analysis." },
              { icon: Shield, title: "Institutional Knowledge Preservation", description: "Capturing research patterns and annotations to build a compounding knowledge base over time." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group border border-black/10 rounded-2xl p-7 md:p-8 hover:border-black/15 transition-colors bg-white"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-5 transition-colors" style={{ backgroundColor: `${ACCENT}14` }}>
                  <item.icon className="w-[18px] h-[18px]" style={{ color: ACCENT }} strokeWidth={1.8} />
                </div>
                <h3 className="font-baskervville text-xl md:text-[1.4rem] mb-3 leading-tight">{item.title}</h3>
                <p className="text-[#1a1a1a]/50 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image after The Approach */}
      <section className="px-6 py-10">
        <div className="container mx-auto max-w-7xl flex justify-center">
          <motion.img
            src={mackinacPhoto1}
            alt="Mackinac Center building"
            className="rounded-xl max-w-full h-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          />
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6">
        <div className="border-t border-black/10" />
      </div>

      {/* 04 / Key Capabilities */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-4">04 / Key Capabilities</p>
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight mb-6">
              A Unified Research Environment
            </h2>
            <p className="text-[#1a1a1a]/60 text-base md:text-lg leading-relaxed max-w-4xl mb-14">
              The platform introduced a set of tightly integrated capabilities. Each component reinforces the others, reducing context switching and accelerating output.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: MessageSquare, title: "AI Legal Chat", description: "Ask complex questions and receive responses backed by direct, linked citations." },
              { icon: Bot, title: "Multi-Agent System", description: "Specialized agents for interpretation, policy analysis, and drafting." },
              { icon: BookOpen, title: "Integrated Legal Reader", description: "Deep document review without leaving the platform." },
              { icon: Highlighter, title: "Highlights & Notes", description: "Structured knowledge capture across documents." },
              { icon: FolderOpen, title: "Research Projects", description: "Organized workspaces with version history." },
              { icon: Upload, title: "Private Document Uploads", description: "Expand the knowledge base beyond public statutes." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group border border-black/10 rounded-2xl p-7 md:p-8 hover:border-black/15 transition-colors bg-white"
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-5 transition-colors" style={{ backgroundColor: `${ACCENT}14` }}>
                  <item.icon className="w-[18px] h-[18px]" style={{ color: ACCENT }} strokeWidth={1.8} />
                </div>
                <h3 className="font-baskervville text-xl md:text-[1.4rem] mb-3 leading-tight">{item.title}</h3>
                <p className="text-[#1a1a1a]/50 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product screenshots — stacked full width */}
      <section className="px-6 py-10">
        <div className="container mx-auto max-w-7xl flex flex-col gap-6">
          {[
            { src: mackinacProduct1, alt: "AI Legal Chat interface" },
            { src: mackinacProduct2, alt: "Integrated Legal Reader with annotations" },
            { src: mackinacProduct3, alt: "Research workspace and version history" },
            { src: mackinacProduct4, alt: "Analytics and research productivity dashboard" },
          ].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="overflow-hidden rounded-xl"
            >
              <img src={img.src} alt={img.alt} className="w-full object-cover rounded-xl" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="container mx-auto max-w-5xl px-6 py-10">
        <div className="border-t border-black/10" />
      </div>

      {/* 05 / Engineering at Scale */}
      <section className="px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/40 mb-8">05 / Engineering at Scale</p>
            <p className="font-baskervville text-[clamp(4rem,10vw,8rem)] leading-none tracking-tight" style={{ color: ACCENT }}>
              400k+
            </p>
            <p className="text-[#1a1a1a]/60 text-lg md:text-xl font-dm-sans mt-4 mb-8">
              Legal documents structured and queryable
            </p>
            <p className="text-[#1a1a1a]/40 text-base leading-relaxed max-w-2xl mx-auto">
              Building AI over hundreds of thousands of legal documents is non-trivial. The system was engineered for ultra-fast retrieval, structured legal text chunking, precise citation mapping, secure internal deployment, and an extensible agent framework.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 06 / The Outcome */}
      <section className="bg-[#1a1a1a] text-white px-6 py-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-4">06 / The Outcome</p>
            <h2 className="font-baskervville text-[clamp(2rem,4vw,3rem)] leading-[1.15] tracking-tight">
              Measurable Acceleration Without Sacrificing Rigor
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
            {[
              { metric: "+60%", title: "Faster Legal Discovery", description: "AI-powered search replaced manual cross-referencing, dramatically reducing time to locate relevant statutes and rulings." },
              { metric: "-45%", title: "Citation Validation Time", description: "Traceable, linked citations eliminated manual verification workflows." },
              { metric: "3x", title: "Faster First-Draft Development", description: "Researchers produce initial policy drafts three times faster with AI-assisted drafting and structured annotations." },
              { metric: "100%", title: "Internal Researcher Adoption", description: "Every researcher at the Mackinac Center adopted the platform as their primary research tool." },
              { metric: "400,000+", title: "Legal Documents Queryable", description: "Michigan's full legal corpus — structured, indexed, and searchable through natural language." },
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
              Need AI infrastructure that reasons — not just retrieves?
            </h2>
            <p className="text-[#1a1a1a]/50 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              We help research-driven organizations build secure, citation-backed AI systems that accelerate analysis and preserve institutional knowledge.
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
              { image: caseStudyHero, category: "Nonprofit Tech", title: "EverRaise", description: "AI-powered supporter engagement platform for Christian nonprofits", link: "/case-studies/everraise" },
              { image: lifeIntlCover, category: "Education Platform", title: "Life International", description: "Multilingual training platform to equip global leaders", link: "/case-studies/life-international" },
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

export default CaseStudyMackinac;
