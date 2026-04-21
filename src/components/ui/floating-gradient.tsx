
import { motion } from "framer-motion";
import gradientBg from "@/assets/gradient-bg.png";

export function FloatingGradient() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pt-[10vh]">
      <motion.img
        src={gradientBg}
        alt=""
        className="w-[80vw] max-w-[1200px] h-auto select-none"
        draggable={false}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 1.2, delay: 2.2, ease: "easeOut" }}
      />
    </div>
  );
}
