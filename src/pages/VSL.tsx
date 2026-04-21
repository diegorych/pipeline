
import React, { useEffect } from 'react';
import { ApiVideoPlayer } from '@/components/ui/api-video-player';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const VSL = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full bg-white">
      <div className="max-w-[850px] mx-auto pt-8 px-4 md:px-6">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img 
            src="/lovable-uploads/f48851af-7384-4b65-bd31-91350c67c84c.png" 
            alt="Pipeline.app Logo" 
            className="h-12"
          />
        </div>

        {/* Headline */}
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-6">
          We'll Build You a Simple Software Service That Generates Recurring Revenue
          <br />
          And If It Doesn't Cover Its Cost in the First 30 Days, You Don't PAY*
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-center text-gray-700 mb-8">
          Watch 3 Minute Video Below For How This Offer Works
        </p>

        {/* Video Container */}
        <div className="w-full aspect-video bg-black mb-8 rounded-lg overflow-hidden">
          <ApiVideoPlayer
            video={{ id: "vi1O0ZNQCSzcj7XLuk95Jam1" }}
            controls={['play', 'progress', 'volume', 'fullscreen']}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* CTA Button with Modal */}
        <div className="text-center mb-12">
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                className="bg-[#FF4444] hover:bg-[#FF2222] text-white font-bold py-8 px-16 text-2xl rounded-full shadow-lg transform transition hover:scale-105"
              >
                Yes! I Want To Learn More
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[800px] p-0">
              <iframe
                src="https://dbirmler.typeform.com/to/fpe6KeUt"
                style={{
                  width: '100%',
                  height: '600px',
                  border: 'none',
                }}
                allow="camera; microphone; autoplay; encrypted-media;"
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Trust Indicators */}
        <div className="text-center text-gray-600 text-sm mb-8">
          <p>🔒 Your information is 100% secure and will never be shared.</p>
          <p className="mt-2">© 2024 Pipeline.app - All Rights Reserved</p>
        </div>
      </div>
    </div>
  );
};

export default VSL;
