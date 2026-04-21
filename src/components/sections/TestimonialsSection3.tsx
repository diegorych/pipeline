
import { motion } from "framer-motion";
import { UserRound } from "lucide-react";

export const TestimonialsSection3 = () => {
  return (
    <div className="bg-white py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center p-8"
          >
            <blockquote className="text-lg text-gray-700 mb-6">
              "Pipeline's team understood our vision from day one. Their technical expertise combined 
              with their business acumen made them the perfect partner for our startup."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                <UserRound className="w-8 h-8 text-blue-600" />
              </div>
              <div className="font-semibold">Lisa Thompson</div>
              <div className="text-sm text-gray-500">Founder, HealthTech Solutions</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center text-center p-8"
          >
            <blockquote className="text-lg text-gray-700 mb-6">
              "Working with Pipeline was a game-changer for our business. They delivered a robust 
              platform that has scaled seamlessly with our growing user base."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                <UserRound className="w-8 h-8 text-blue-600" />
              </div>
              <div className="font-semibold">Alex Martinez</div>
              <div className="text-sm text-gray-500">CEO, GrowthScale</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
