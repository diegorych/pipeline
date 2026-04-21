
import { motion } from "framer-motion";

export const TestimonialsSection = () => {
  return (
    <div className="bg-white py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* First Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center p-8"
          >
            <blockquote className="text-lg text-gray-700 mb-6">
              "One of the biggest challenges I see non-technical founders face is wanting to build an app or site and not knowing how. If that describes you, I'd encourage you to have a chat with my friend Dan Irmler who is pivoting to help founders with exactly that. Dan is an amazing guy and exploring this is well worth your time."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-3">
                <img 
                  src="/lovable-uploads/be1510e8-8d66-4cdd-be0a-a3861a66eccf.png" 
                  alt="John Verlee" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-semibold">John Verlee</div>
              <div className="text-sm text-gray-500">Founder of BreezeChms.com</div>
            </div>
          </motion.div>

          {/* Second Testimonial */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center text-center p-8"
          >
            <blockquote className="text-lg text-gray-700 mb-6">
              "Dan is a sharp guy with a real talent for building meaningful, high-impact software. He has a great ability to take complex ideas and turn them into simple, effective solutions. He can help you move the needle."
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full overflow-hidden mb-3">
                <img 
                  src="/lovable-uploads/9704ba2a-2a34-450d-80b3-aa744ba2e31b.png" 
                  alt="Paul Hontz" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="font-semibold">Paul Hontz</div>
              <div className="text-sm text-gray-500">Founder of PostSunday.com</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
