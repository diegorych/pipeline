
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    quote:
      "One of the biggest challenges I see non-technical founders face is wanting to build an app or site and not knowing how. If that describes you, I'd encourage you to have a chat with my friend Dan Irmler. Dan is an amazing guy and exploring this is well worth your time.",
    name: "John Verlee",
    role: "FOUNDER @ BREEZECHMS",
    image: "/lovable-uploads/be1510e8-8d66-4cdd-be0a-a3861a66eccf.png",
    org: "BreezeChms",
  },
  {
    quote:
      "Dan is a sharp guy with a real talent for building meaningful, high-impact software. He has a great ability to take complex ideas and turn them into simple, effective solutions. He can help you move the needle.",
    name: "Paul Hontz",
    role: "FOUNDER @ POSTSUNDAY",
    image: "/lovable-uploads/9704ba2a-2a34-450d-80b3-aa744ba2e31b.png",
    org: "PostSunday",
  },
  {
    quote:
      "Pipeline helped us rethink our entire digital strategy. Their approach to technology is refreshing — practical, mission-focused, and always with an eye toward long-term impact.",
    name: "Sarah Mitchell",
    role: "DIRECTOR @ GRACEWORKS",
    image: "/lovable-uploads/be1510e8-8d66-4cdd-be0a-a3861a66eccf.png",
    org: "GraceWorks",
  },
  {
    quote:
      "Working with Dan and the Pipeline team was a game-changer for our organization. They understood our mission from day one and delivered solutions that truly moved the needle.",
    name: "Mark Stevens",
    role: "CEO @ FAITHBRIDGE",
    image: "/lovable-uploads/9704ba2a-2a34-450d-80b3-aa744ba2e31b.png",
    org: "FaithBridge",
  },
];

// Group testimonials in pairs
function getPairs<T>(arr: T[]): T[][] {
  const pairs: T[][] = [];
  for (let i = 0; i < arr.length; i += 2) {
    pairs.push(arr.slice(i, i + 2));
  }
  return pairs;
}

export function SocialProofSection() {
  const pairs = getPairs(TESTIMONIALS);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (dir: number) => {
    setDirection(dir);
    setPage((prev) => {
      const next = prev + dir;
      if (next < 0) return pairs.length - 1;
      if (next >= pairs.length) return 0;
      return next;
    });
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section className="py-24 md:py-32 px-6 bg-white">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="tracking-[0.3em] uppercase text-[#1a1a1a]/40 mb-6 text-sm font-dm-sans">
            [ What People Say ]
          </p>
          <h2 className="font-baskervville text-[clamp(2rem,5vw,3.5rem)] leading-tight">
            Real stories, real impact
          </h2>
          <p className="text-[#1a1a1a]/50 font-dm-sans mt-4 max-w-lg mx-auto text-sm">
            Mission-driven leaders trust Pipeline to remove technology friction and amplify their work.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Arrows */}
          <button
            onClick={() => paginate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black/5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#1a1a1a]/60" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-black/10 bg-white flex items-center justify-center hover:bg-black/5 transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-[#1a1a1a]/60" />
          </button>

          {/* Cards */}
          <div className="overflow-hidden px-8 min-h-[500px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid md:grid-cols-2 gap-6"
              >
                {pairs[page].map((t, i) => (
                  <div
                    key={i}
                    className="border border-black/10 rounded-2xl p-8 md:p-10 flex flex-col justify-between"
                  >
                    <div>
                      <p className="font-dm-sans font-semibold text-sm tracking-wide mb-6">
                        {t.org}
                      </p>
                      <blockquote className="font-baskervville text-lg md:text-xl leading-relaxed text-[#1a1a1a]/80">
                        "{t.quote}"
                      </blockquote>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-[#fe4167]/30 my-8" />

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-baskervville text-base">{t.name}</p>
                        <p className="font-dm-sans text-xs tracking-[0.15em] text-[#1a1a1a]/40 uppercase">
                          {t.role}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {pairs.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > page ? 1 : -1); setPage(i); }}
                className={`w-2 h-2 rounded-full transition-colors ${i === page ? "bg-[#1a1a1a]" : "bg-[#1a1a1a]/20"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
