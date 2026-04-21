
import { Play, X } from "lucide-react";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useState } from "react";

export const AnimatedPlayButton = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative group cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="w-24 h-24 rounded-full overflow-hidden relative">
          {/* Video Background */}
          <iframe
            src="https://player.vimeo.com/video/1051181451?h=16599164e0&background=1&autoplay=1&loop=1&byline=0&title=0&muted=1"
            className="absolute scale-[3] origin-center -translate-y-1/4 inset-0 w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
          />
          
          {/* Pink overlay */}
          <div className="absolute inset-0 bg-pink-500/30 flex items-center justify-center">
            <Play className="w-10 h-10 text-white" />
          </div>
        </div>
      </motion.div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl p-0 bg-black overflow-hidden">
          <DialogTitle className="sr-only">Video Player</DialogTitle>
          <DialogDescription className="sr-only">
            Full screen video player
          </DialogDescription>
          <DialogClose className="absolute right-4 top-4 z-10">
            <X className="h-6 w-6 text-white hover:text-white/80" />
          </DialogClose>
          <div className="relative pt-[56.25%] w-full">
            <iframe
              src="https://player.vimeo.com/video/1051181451?h=16599164e0&autoplay=1"
              className="absolute top-0 left-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
