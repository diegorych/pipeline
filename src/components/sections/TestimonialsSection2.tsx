
import { motion } from "framer-motion";
import { UserRound } from "lucide-react";

export const TestimonialsSection2 = () => {
  return (
    <div className="bg-gray-50 py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center p-8"
          >
            <blockquote className="text-lg text-gray-700 mb-6">
              "Pipeline's approach to development is refreshing. They don't just write code; they think strategically 
              about the product's future and scalability."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                <UserRound className="w-8 h-8 text-blue-600" />
              </div>
              <div className="font-semibold">David Park</div>
              <div className="text-sm text-gray-500">CTO, InnovateTech</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center text-center p-8"
          >
            <blockquote className="text-lg text-gray-700 mb-6">
              "What impressed me most was their ability to translate our complex requirements into 
              a simple, user-friendly solution. They exceeded our expectations."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                <UserRound className="w-8 h-8 text-blue-600" />
              </div>
              <div className="font-semibold">Emily Rodriguez</div>
              <div className="text-sm text-gray-500">Product Manager, CloudScale</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
