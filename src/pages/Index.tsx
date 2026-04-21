import { PricingCard } from "@/components/ui/pricing-card";
import { PortfolioHighlight } from "@/components/ui/portfolio-highlight";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { CEOSection } from "@/components/sections/CEOSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { CalendarSection } from "@/components/sections/CalendarSection";
import { Faq3 } from "@/components/blocks/faq3";
import { GuaranteeCards } from "@/components/ui/guarantee-cards";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PRICING_TIERS = [{
  name: "Full-Stack Partner",
  price: {
    monthly: 8799,
    quarterly: 6678
  },
  description: "For founders looking for strategy, design and development partner with quick turnaround time.",
  features: [
    "Bi-Weekly 1hr Sync",
    "Complete ownership of the IP",
    "UI and UX Designs",
    "Frontend and Backend Development",
    "Pause or cancel any time"
  ],
  cta: "Get Started",
  highlighted: true
}];

const Index = () => {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'quarterly'>('monthly');
  const footerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);

  console.log('Index: Component rendering');
  
  return (
    <div className="relative">
      {/* Login Button */}
      <div className="fixed top-4 right-4 z-50">
        <Button asChild variant="outline">
          <Link to="/auth">Admin Login</Link>
        </Button>
      </div>
      
      <HeroSection />
      <CEOSection />
      <TestimonialsSection />
      <HowItWorksSection />
      <ComparisonSection />
      <div className="bg-white py-12 md:py-24">
        <PortfolioHighlight />
      </div>
      <div className="bg-white">
        <Faq3 
          heading="Frequently Asked Questions"
          description="Everything you need to know about our services. Can't find the answer you're looking for? Contact our support team."
          supportHeading="Still have questions?"
          supportDescription="Can't find the answer you're looking for? Our support team is here to help with any questions or concerns."
          supportButtonText="Contact Support"
          supportButtonUrl="#"
        />
      </div>
      <CalendarSection />
      <div ref={footerRef} className="bg-black h-[200px] relative">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
        <motion.div 
          style={{ y }}
          className="absolute inset-x-0 bottom-0 flex justify-center items-end pb-4 px-4"
        >
          <span className="font-darker text-[80pt] md:text-[180pt] leading-none text-white whitespace-nowrap max-w-full overflow-hidden">
            Pipeline.app
          </span>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
