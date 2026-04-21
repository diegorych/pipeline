
import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion"

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

interface Faq3Props {
  heading: string;
  description: string;
  items?: FaqItem[];
  supportHeading: string;
  supportDescription: string;
  supportButtonText: string;
  supportButtonUrl: string;
}

const faqItems = [
  {
    id: "faq-1",
    question: "What's included in the AI transformation service?",
    answer: "You get a comprehensive AI workflow audit, custom strategy development, implementation support, and ongoing optimization. This includes process mapping, ROI analysis, tool selection, integration planning, team training, and continuous performance monitoring—all designed to deliver measurable business results."
  },
  {
    id: "faq-2",
    question: "How quickly can you identify AI opportunities in my business?",
    answer: "We can identify high-impact AI opportunities within the first week through our comprehensive audit process. This includes stakeholder interviews, workflow analysis, and ROI projections. You'll have a clear AI roadmap with specific implementation priorities in just 5-7 days."
  },
  {
    id: "faq-3",
    question: "I'm not technical—can you work with my team?",
    answer: "Absolutely! Most of our clients are business leaders, not technical experts. We specialize in translating AI capabilities into business value. We handle all technical aspects while ensuring your team understands and adopts the solutions effectively."
  },
  {
    id: "faq-4",
    question: "How do you ensure AI implementations actually deliver ROI?",
    answer: "We start with clear ROI targets and track performance metrics from day one. Our audit identifies opportunities with the highest impact potential, and we implement solutions incrementally, measuring results at each phase. You'll see concrete savings and efficiency gains, not just cool technology."
  },
  {
    id: "faq-5",
    question: "What types of AI solutions do you implement?",
    answer: "We focus on practical AI applications that solve real business problems: workflow automation, document processing, customer service optimization, data analysis, content generation, and process intelligence. The specific solutions depend on your audit results and business priorities."
  },
  {
    id: "faq-6",
    question: "How do you handle change management and team adoption?",
    answer: "Change management is built into our process. We involve key stakeholders in planning, provide comprehensive training, and implement solutions gradually to minimize disruption. Our approach ensures your team embraces AI tools rather than resisting them."
  },
  {
    id: "faq-7",
    question: "What if our current tools and systems can't integrate with AI?",
    answer: "We assess your existing tech stack during the audit and design integration strategies that work with your current systems. Often, we can implement AI solutions that complement rather than replace your existing tools, maximizing your current investment."
  },
  {
    id: "faq-8",
    question: "How do you stay current with rapidly changing AI technology?",
    answer: "I continuously research and test new AI tools and approaches, focusing on business applications rather than just technical novelty. Our recommendations are based on proven solutions that deliver consistent results, not experimental technology."
  },
  {
    id: "faq-9",
    question: "Do you really handle strategy, implementation, and optimization?",
    answer: "Yes! I bring deep experience in business strategy, AI implementation, and performance optimization. Having scaled companies and led product teams, I understand both the strategic and tactical aspects of successful AI transformation—from initial audit through ongoing optimization."
  },
  {
    id: "faq-10",
    question: "What happens after the initial implementation?",
    answer: "We provide ongoing optimization and scaling support. This includes monitoring performance metrics, refining processes, training additional team members, and identifying new AI opportunities as they emerge. Your AI transformation continues to evolve and deliver value."
  },
  {
    id: "faq-11",
    question: "How do you ensure data security and privacy?",
    answer: "Data security is paramount in all our implementations. We evaluate tools for compliance, implement proper access controls, and ensure all AI solutions meet your industry's security standards. We prioritize solutions that process data securely and maintain your privacy requirements."
  },
  {
    id: "faq-12",
    question: "What's the typical ROI timeline for AI implementations?",
    answer: "Most clients see initial efficiency gains within 2-4 weeks of implementation. Significant ROI typically materializes within 2-3 months, with continued improvements as we optimize and scale successful solutions. Many clients save 10-20 hours per week per affected employee."
  },
  {
    id: "faq-13",
    question: "How do you prioritize which AI opportunities to tackle first?",
    answer: "We use a proven framework evaluating impact potential, implementation complexity, and resource requirements. High-impact, low-complexity opportunities get priority, ensuring quick wins that build momentum for larger transformations."
  },
  {
    id: "faq-14",
    question: "Can you work with businesses of any size?",
    answer: "We work best with established businesses (10+ employees) that have defined processes and growth goals. Whether you're a mid-market company or growing startup, if you have workflows that could benefit from AI optimization, we can help deliver measurable results."
  }
];

const CustomAccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-start justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180 text-left",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 ml-4 mt-1" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))

CustomAccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName

export function Faq3({
  heading = "Frequently asked questions",
  description = "Find answers to common questions about our products. Can't find what you're looking for? Contact us through email dan@pipeline.app",
  items = faqItems,
  supportHeading = "Still have questions?",
  supportDescription = "Can't find the answer you're looking for? Contact our support team.",
  supportButtonText = "Contact Support",
  supportButtonUrl = "#",
}: Faq3Props) {
  return (
    <section className="relative pb-96 pt-32">
      <div className="container space-y-16 relative z-10">
        <div className="mx-auto flex max-w-3xl flex-col text-left md:text-center">
          <h2 className="text-4xl md:text-5xl font-grotesk mb-4">
            <span className="font-baskervville italic text-[120%]">Frequently</span>
            <span className="font-grotesk"> Asked Questions</span>
          </h2>
          <p className="text-muted-foreground lg:text-lg">{description}</p>
        </div>
        <Accordion
          type="single"
          collapsible
          className="mx-auto w-full lg:max-w-3xl"
        >
          {items.map((item) => (
            <AccordionItem key={item.id} value={item.id}>
              <CustomAccordionTrigger className="transition-opacity duration-200 hover:no-underline hover:opacity-60">
                <div className="font-medium sm:py-1 lg:py-2 lg:text-lg">
                  {item.question}
                </div>
              </CustomAccordionTrigger>
              <AccordionContent className="sm:mb-1 lg:mb-2">
                <div className="text-muted-foreground lg:text-lg text-left">
                  {item.answer}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-96 w-full overflow-hidden">
        <img
          src="/lovable-uploads/db637243-66e7-404f-8112-6d988e0e5252.png"
          alt="Futuristic landscape with wind turbines and distant city"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-transparent"></div>
      </div>
    </section>
  );
}
