
"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Tab {
  title: string
  value: string
  content?: React.ReactNode
}

interface TabsProps {
  tabs: Tab[]
  defaultValue?: string
  showCards?: boolean
}

export function Tabs({ tabs, defaultValue, showCards = false }: TabsProps) {
  const [activeTab, setActiveTab] = React.useState(defaultValue || tabs[0].value)

  return (
    <div className="w-full">
      <div className="flex flex-row items-center justify-center mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "relative px-4 py-2 rounded-lg text-sm transition-colors",
              activeTab === tab.value
                ? "text-black dark:text-white"
                : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
            )}
          >
            {activeTab === tab.value && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-gray-100 dark:bg-gray-800 rounded-lg"
                style={{ zIndex: -1 }}
                transition={{ duration: 0.2 }}
              />
            )}
            {tab.title}
          </button>
        ))}
      </div>

      <div className="relative w-full">
        {tabs.map((tab) => (
          <motion.div
            key={tab.value}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: activeTab === tab.value ? 1 : 0,
              y: activeTab === tab.value ? 0 : 20,
              zIndex: activeTab === tab.value ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
            className={cn(
              "absolute inset-0 h-full w-full",
              showCards && "pointer-events-none"
            )}
            style={{
              display: activeTab === tab.value ? "block" : "none",
            }}
          >
            {tab.content}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
