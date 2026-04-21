
import { X, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ComparisonSection = () => {
  return <div className="bg-white py-12 md:py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-grotesk text-center mb-8 md:mb-16">
          <span style={{ fontFamily: 'Baskervville', fontStyle: 'italic' }} className="text-[120%]">Stop Wasting</span>
          <span className="font-grotesk"> Resources on AI That Doesn't Work</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-4 md:gap-8">
          {/* Before Column */}
          <div className="bg-gray-50 rounded-2xl p-4 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8">Before AI Strategy</h3>
            <ul className="space-y-4 md:space-y-6">
              {["Tool Overload: Endless AI tools, no clear direction.", 
                "Wasted Budget: Expensive subscriptions with no measurable ROI.", 
                "Process Chaos: AI implementations that break existing workflows.", 
                "Team Resistance: Staff overwhelmed by constant tool changes.", 
                "No Results: Months of experimentation with nothing to show."].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 mt-1 text-gray-400 shrink-0" />
                  <span className="text-sm md:text-base text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 md:mt-8 p-4 md:p-6 bg-gray-100 rounded-xl">
              <p className="text-lg md:text-xl font-semibold text-gray-800">Money burned, time wasted, teams frustrated...</p>
            </div>
          </div>

          {/* After Column */}
          <div className="bg-[#F2FCE2] rounded-2xl p-4 md:p-8">
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8">With Pipeline AI Strategy</h3>
            <ul className="space-y-4 md:space-y-6">
              {["Strategic Focus: Clear AI roadmap with defined ROI targets.", 
                "Proven Results: Implementations that deliver measurable savings.", 
                "Seamless Integration: AI that enhances, not disrupts workflows.", 
                "Team Adoption: Proper training and change management.", 
                "Continuous Value: Ongoing optimization and scaling."].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 mt-1 text-green-600 shrink-0" />
                  <span className="text-sm md:text-base text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 md:mt-8 p-4 md:p-6 bg-white rounded-xl">
              <p className="text-lg md:text-xl font-semibold text-gray-800 mb-6">Strategic, measurable, and continuously optimized.</p>
              <Button className="bg-[#fe4167] hover:bg-[#fe4167]/90 text-white px-12 py-6 text-lg w-full rounded-none">
                Get AI Audit
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
