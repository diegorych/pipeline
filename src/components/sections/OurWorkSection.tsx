
import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import caseStudyHero from "@/assets/case-study-hero.png";
import lifeIntlCover from "@/assets/life-intl-cover.png";
import mackinacHero from "@/assets/mackinac-hero.png";

const PROJECTS = [
{
  title: "Building the Intelligent Supporter Infrastructure for Christian Missions",
  category: "AI-powered engagement platform for Christian nonprofits",
  image: caseStudyHero,
  link: "/case-studies/everraise"
},
{
  title: "Multiplying Global Impact Through a Multilingual Training Platform",
  category: "AI-powered multilingual training platform for Christian nonprofits",
  image: lifeIntlCover,
  link: "/case-studies/life-international"
},
{
  title: "Building the Legal Intelligence Layer for Public Policy",
  category: "Legal AI · RAG Architecture · Knowledge Systems",
  image: mackinacHero,
  link: "/case-studies/mackinac"
}];

function ProjectCard({ project, index }: {project: typeof PROJECTS[0];index: number;}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-16 items-center`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>

      <div className="w-full md:w-[55%] overflow-hidden rounded-2xl">
        <img
          src={project.image}
          alt={project.title}
          loading="eager"
          className="w-full aspect-[4/3] object-cover rounded-2xl hover:scale-105 transition-transform duration-700"
        />
      </div>

      <div className={`w-full md:w-[40%] flex flex-col ${isEven ? "" : "md:items-end md:text-right"}`}>
        <h3 className="text-4xl md:text-5xl font-baskervville leading-tight">{project.title}</h3>
        <p className="text-sm text-[#1a1a1a]/40 font-dm-sans mt-3">{project.category}</p>
        <a href={project.link} className="mt-6 text-sm font-dm-sans font-medium flex items-center gap-1.5 text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors group">
          View project <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>
    </motion.div>);
}

export function OurWorkSection() {
  return (
    <section className="py-20 md:py-32 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="tracking-[0.3em] uppercase text-[#1a1a1a]/40 mb-20 text-sm font-normal">

          [ Our Work ]
        </motion.p>

        <div className="flex flex-col gap-20 md:gap-32">
          {PROJECTS.map((project, i) =>
          <ProjectCard key={project.title} project={project} index={i} />
          )}
        </div>
      </div>
    </section>);

}