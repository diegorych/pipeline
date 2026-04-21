
import { useEffect } from "react";
import { motion } from "framer-motion";

export function CTASection() {
  useEffect(() => {
    const script = document.createElement("script");
    script.innerHTML = `
      (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
      Cal("init", "pipeline-cta", {origin:"https://cal.com"});
      Cal.ns["pipeline-cta"]("inline", {
        elementOrSelector:"#cta-cal-inline",
        config: {"layout":"month_view","theme":"dark"},
        calLink: "dan-irmler/pipeline.app-intro",
      });
      Cal.ns["pipeline-cta"]("ui", {
        "theme":"dark",
        "cssVarsPerTheme":{
          "light":{"cal-brand":"#fe4167"},
          "dark":{"cal-brand":"#fe4167"}
        },
        "hideEventTypeDetails":false,
        "layout":"month_view"
      });
    `;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section className="bg-[#1a1a1a] text-white py-24 md:py-32 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Centered header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="flex items-center justify-center gap-2 tracking-[0.25em] uppercase text-white/40 text-xs font-dm-sans mb-8">
            <span className="w-2 h-2 rounded-full bg-[#fe4167] inline-block" />
            Open for new partners
          </p>

          <h2 className="font-baskervville text-[clamp(2.5rem,6vw,5rem)] leading-[1.05]">
            Let's create{" "}
            <span className="text-white/30">something</span>{" "}
            amazing.
          </h2>

          <p className="text-white/50 font-dm-sans text-base md:text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
            Ready to leverage technology for your mission? Skip the back-and-forth emails. Book a time directly on Daniel's calendar.
          </p>
        </motion.div>

        {/* Full-width calendar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-2xl overflow-hidden"
        >
          <div
            id="cta-cal-inline"
            className="w-full min-h-[500px] md:min-h-[600px]"
          />
        </motion.div>

      </div>
    </section>
  );
}
