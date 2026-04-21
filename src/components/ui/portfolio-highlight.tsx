
"use client";

import React from "react";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "Better NPS",
    value: "betternps",
    video: "https://iugsurlifajoibduxtnv.supabase.co/storage/v1/object/public/Video//BetterNPS_2.mp4",
    description: "",
    tags: []
  }
];

export function PortfolioHighlight() {
  const [activeProject, setActiveProject] = React.useState(PROJECTS[0]);

  return (
    <div className="container mx-auto max-w-4xl px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          className="relative aspect-[8/5] mb-4 rounded-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.video
            key={activeProject.video}
            src={activeProject.video}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center gap-2 md:gap-4">
          {PROJECTS.map((project) => (
            <button
              key={project.value}
              onClick={() => setActiveProject(project)}
              className={`px-3 py-2 md:px-4 md:py-2 rounded-lg transition-colors ${
                activeProject.value === project.value
                  ? "bg-gray-100 dark:bg-gray-800 text-black dark:text-white"
                  : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {project.title}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
