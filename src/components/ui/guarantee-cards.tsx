
import { PauseCircle, CheckCircle } from "lucide-react";

export const GuaranteeCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
      <div className="p-6 rounded-2xl border border-[#C8C8C9] bg-white/50">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
          <PauseCircle className="h-5 w-5 flex-shrink-0" />
          <div className="text-center md:text-left">
            <h3 className="text-lg font-medium mb-1">Pause anytime</h3>
            <p className="text-gray-500 text-sm">
              Temporarily pause your subscription anytime, no sweat.
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl border border-[#C8C8C9] bg-white/50">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-3">
          <CheckCircle className="h-5 w-5 flex-shrink-0" />
          <div className="text-center md:text-left">
            <h3 className="text-lg font-medium mb-1">Try it for a week</h3>
            <p className="text-gray-500 text-sm">
              Not loving it after a week? Get 75% back, no questions asked.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
