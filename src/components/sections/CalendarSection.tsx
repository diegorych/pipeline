import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export const CalendarSection = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.innerHTML = `
      (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
      Cal("init", "pipeline.app-intro", {origin:"https://cal.com"});

      Cal.ns["pipeline.app-intro"]("inline", {
        elementOrSelector:"#my-cal-inline",
        config: {"layout":"month_view","theme":"dark"},
        calLink: "dan-irmler/pipeline.app-intro",
      });

      Cal.ns["pipeline.app-intro"]("ui", {
        "theme":"dark",
        "cssVarsPerTheme":{
          "light":{"cal-brand":"#133245"},
          "dark":{"cal-brand":"#fafafa"}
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
    <section id="calendar-section" className="bg-black py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-4xl md:text-5xl font-grotesk">
            <span className="font-grotesk text-white">Grab a Spot, </span>
            <span style={{ fontFamily: 'Baskervville', fontStyle: 'italic' }} className="text-[120%] text-white">Let's Talk</span>
          </h2>
          <p className="mt-3 md:mt-4 text-base md:text-lg text-gray-300">Schedule 30min where we can talk through your idea and how we Pipeline.app can help!</p>
        </div>
        <div className="h-[500px] md:h-[650px] bg-black rounded-xl">
          <div id="my-cal-inline" className="w-full h-full overflow-auto" />
        </div>
        
        {/* Navigation Menu */}
        <nav className="mt-8 pt-8">
          <ul className="flex flex-wrap justify-center gap-6 text-gray-400">
            <li>
              <Link to="/vsl" className="hover:text-white transition-colors">
                Service Business
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-white transition-colors">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
};
