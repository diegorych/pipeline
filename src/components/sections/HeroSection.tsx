
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedGradientBackground from "@/components/ui/animated-gradient-background";

export const HeroSection = () => {
  const scrollToCalendar = () => {
    const calendarSection = document.querySelector('#calendar-section');
    if (calendarSection) {
      calendarSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  const scrollToPricing = () => {
    const pricingSection = document.querySelector('#pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };

  const currentMonth = new Date().toLocaleString('en-US', { month: 'long' });

  return <div className="relative w-full md:h-screen overflow-hidden">
      <AnimatedGradientBackground gradientColors={["#0A0A0A", "#2979FF", "#FF80AB", "#FF6D00", "#FFD600", "#00E676", "#3D5AFE"]} Breathing={true} />
      
      <div className="relative z-20 w-full">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="flex md:justify-between items-center py-4 flex-col md:flex-row gap-4">
              <motion.img 
                src="/lovable-uploads/f955f9a5-a3d4-47e1-be2d-d142ebee3ba9.png" 
                alt="Pipeline.app" 
                className="h-8 w-auto" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ duration: 0.5 }} 
              />
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.5, delay: 0.2 }}
                className="hidden md:flex gap-4 items-center"
              >
                <Button variant="link" size="sm" className="text-sm text-white hover:text-white/90" onClick={() => window.location.href = '/blog'}>
                  AI Insights
                </Button>
                <Button variant="link" size="sm" className="text-sm text-white hover:text-white/90" onClick={scrollToCalendar}>
                  Book AI Audit <Phone className="ml-2 h-4 w-4 fill-white/[0.04]" />
                </Button>
                <Button size="sm" className="bg-[#fe4167] text-white hover:bg-[#fe4167]/90 transition-colors" onClick={scrollToPricing}>
                  See Services <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </nav>
          </div>
        </div>
      </div>

      <div className="relative z-10 h-full px-4 container mx-auto md:-mt-8">
        <div className="grid md:grid-cols-2 gap-4 md:gap-8 h-full items-center max-w-4xl mx-auto">
          <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8
          }} className="flex flex-col items-center md:items-start justify-center space-y-4 md:space-y-6">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm md:text-base font-medium text-[#fe4167] bg-[#fe4167]/10 px-4 py-2 rounded-full text-center md:text-left"
            >
              Limited availability, 2 AI audits for {currentMonth}
            </motion.p>
            
            <motion.h1 initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.5
            }} className="text-4xl md:text-7xl font-grotesk text-white tracking-tight leading-[1.1] text-center md:text-left">
              Turn Your AI Vision into{" "}
              <span className="font-baskervville italic text-[120%] -mt-6 inline-block">profitable reality</span>
            </motion.h1>

            <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.8,
              delay: 0.7
            }} className="text-sm md:text-lg text-white/90 space-y-4 text-center md:text-left">
              <p className="text-base md:text-xl">AI workflow audit, strategic implementation, and proven ROI. We help companies save time and money through intelligent automation.</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full aspect-video md:hidden relative rounded-2xl overflow-hidden mt-8"
            >
              <iframe 
                src="https://embed.api.video/vod/vi1O0ZNQCSzcj7XLuk95Jam1" 
                width="100%" 
                height="100%" 
                frameBorder="0" 
                scrolling="no" 
                allowFullScreen={true}
              />
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="aspect-square w-full relative rounded-2xl overflow-hidden hidden md:block"
          >
            <iframe 
              src="https://embed.api.video/vod/vi1O0ZNQCSzcj7XLuk95Jam1" 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              allowFullScreen={true}
            />
          </motion.div>
        </div>
      </div>
    </div>;
};
