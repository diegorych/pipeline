import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CEOSection = () => {
  const scrollToCalendar = () => {
    const element = document.getElementById('calendar-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-grotesk text-black">
              <span className="font-baskervville italic text-[120%]">Welcome</span> to the AI transformation era
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600">
              <p>
                In today's rapidly evolving business landscape, <span className="bg-[#FEF7CD]">AI isn't just a buzzword—it's your competitive advantage.</span> 
                But navigating the AI landscape can be overwhelming. Which tools actually deliver ROI? How do you 
                integrate AI without disrupting your existing workflows?
              </p>
              
              <p>
                I'm Dan Irmler, and I've been where you are. I've bootstrapped my own SaaS, had a profitable exit, 
                and served as VP of Product at Tithe.ly, where I helped scale the company from 8,000 to 40,000 customers 
                through strategic technology implementations.
              </p>
              
              <p>
                My approach is methodical: <span className="bg-[#FEF7CD]">We start with a comprehensive AI audit of your current workflows, 
                identify high-impact opportunities, then implement solutions that deliver measurable results.</span> Here's what you get:
              </p>

              <p>
                With my proven methodology, your AI transformation gets the strategic focus it deserves. I've helped 
                companies identify $50K+ in annual savings through intelligent automation, streamline operations that 
                previously took hours into minutes, and <span className="bg-[#FEF7CD]">implement AI solutions that actually work—not just 
                impressive demos.</span>
              </p>

              <p>
                Remember, successful AI implementation isn't about using the latest tools. It's about understanding your 
                business processes, identifying the right opportunities, and implementing solutions that scale with your growth.
              </p>

              <p>
                Let's transform your business together. Your workflows, combined with my AI expertise, 
                can unlock efficiency and profitability you never thought possible.
              </p>

              <p className="font-medium">
                Ready to audit your AI potential?
              </p>
            </div>
            
            <div className="pt-4">
              <div className="border-t border-gray-200 pt-4">
                <p className="font-bold text-xl">Daniel Irmler</p>
                <p className="text-gray-600">AI Transformation Specialist & CEO</p>
                <Button 
                  variant="default"
                  className="mt-6 bg-[#fe4167] hover:bg-[#fe4167]/90 text-white px-8 py-6 text-lg transition-all duration-300 ease-in-out group flex items-center justify-center"
                  onClick={scrollToCalendar}
                >
                  <span>Book AI Audit Call</span>
                  <ArrowRight className="ml-3 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-full min-h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl" />
            <div className="relative h-full">
              <img 
                src="/lovable-uploads/b3216603-7fb9-445b-84f4-e23cf21e258c.png"
                alt="Futuristic city with tall buildings and a river surrounded by lush vegetation"
                className="w-full h-full object-cover rounded-3xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
