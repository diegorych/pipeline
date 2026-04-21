
import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { Check } from "lucide-react";

export function DevelopmentTimelineSection() {
  const timelineData = [
    {
      title: <h3 className="font-grotesk text-7xl text-black tracking-tight leading-[1.1]">Audit</h3>,
      duration: "Week 1",
      content: (
        <div>
          <div className="w-full h-32 mb-4 overflow-hidden rounded-lg">
            <img 
              src="/lovable-uploads/a0b31460-4d91-48c3-a9da-ff37d92939cf.png" 
              alt="Solar panels in a desert landscape" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-8">
            We begin with a comprehensive AI Workflow Audit—a deep dive into your current processes, pain points, and untapped opportunities. Through stakeholder interviews and process mapping, we identify where AI can deliver the highest ROI. This phase culminates in your personalized "AI Opportunity Blueprint"—a clear roadmap showing exactly where to implement AI for maximum impact.
          </p>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Deliverables:</h4>
            {[
              "Comprehensive workflow audit session",
              "Stakeholder interviews & process mapping",
              "AI Opportunity Blueprint with ROI projections"
            ].map((item, index) => (
              <div key={index} className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
                <Check size={14} color="#fe4167" />
                {item}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: <h3 className="font-grotesk text-7xl text-black tracking-tight leading-[1.1]">Strategy</h3>,
      duration: "Week 2",
      content: (
        <div>
          <div className="w-full h-32 mb-4 overflow-hidden rounded-lg">
            <img 
              src="/lovable-uploads/2ea829b5-dd75-4f02-8849-c2f2093c7c45.png" 
              alt="Coastal cliffs with wind turbines" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-8">
            With opportunities identified, we develop your custom AI Implementation Strategy. We select the right tools, design integration approaches, and create detailed implementation plans. This includes vendor evaluation, cost-benefit analysis, and change management strategies to ensure smooth adoption across your organization.
          </p>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Deliverables:</h4>
            {[
              "Custom AI Implementation Strategy",
              "Tool selection & vendor evaluation",
              "Integration roadmap & timeline"
            ].map((item, index) => (
              <div key={index} className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
                <Check size={14} color="#fe4167" />
                {item}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: <h3 className="font-grotesk text-7xl text-black tracking-tight leading-[1.1]">Implement</h3>,
      duration: "Week 3 & 4",
      content: (
        <div>
          <div className="w-full h-32 mb-4 overflow-hidden rounded-lg">
            <img 
              src="/lovable-uploads/a708b99b-e033-4c55-a1a5-85a402311b3e.png" 
              alt="Futuristic circular buildings with gardens" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-8">
            We roll out your AI solutions systematically, starting with high-impact, low-risk implementations. This includes tool setup, workflow integration, team training, and performance monitoring. We ensure each AI solution is properly configured and delivering the expected results before moving to the next phase.
          </p>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Deliverables:</h4>
            {[
              "AI tool implementation & configuration",
              "Team training & adoption support",
              "Performance monitoring setup"
            ].map((item, index) => (
              <div key={index} className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
                <Check size={14} color="#fe4167" />
                {item}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: <h3 className="font-grotesk text-7xl text-black tracking-tight leading-[1.1]">Optimize</h3>,
      duration: "Week 5+",
      content: (
        <div>
          <div className="w-full h-32 mb-4 overflow-hidden rounded-lg">
            <img 
              src="/lovable-uploads/7d1c81d6-85cf-42bb-8c0a-dd3b7708ba7b.png" 
              alt="Futuristic winter cityscape with illuminated buildings" 
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-neutral-800 dark:text-neutral-200 text-sm md:text-base font-normal mb-8">
            We continuously monitor and optimize your AI implementations for maximum ROI. This includes performance analysis, process refinement, and scaling successful solutions across your organization. Our ongoing support ensures your AI transformation delivers sustained value and adapts to your evolving business needs.
          </p>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-2">Deliverables:</h4>
            {[
              "ROI tracking & performance optimization",
              "Scaling successful AI implementations",
              "Ongoing support & strategic guidance"
            ].map((item, index) => (
              <div key={index} className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
                <Check size={14} color="#fe4167" />
                {item}
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="w-full">
      <Timeline 
        data={timelineData} 
      />
    </div>
  );
}
