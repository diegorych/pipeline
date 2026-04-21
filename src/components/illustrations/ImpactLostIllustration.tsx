import { motion } from "framer-motion";

const ImpactLostIllustration = () => {
  return (
    <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* Isometric floor */}
      <path d="M150 258 L40 200 L150 142 L260 200 Z" fill="#fe4167" fillOpacity={0.04} />

      {/* Large hourglass - detailed isometric */}
      <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        {/* Frame - top bar */}
        <path d="M120 100 L130 95 L180 95 L170 100 Z" fill="#fe4167" fillOpacity={0.15} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.4} />
        <path d="M170 100 L180 95 L180 98 L170 103 Z" fill="#fe4167" fillOpacity={0.2} />
        <path d="M120 100 L120 103 L170 103 L170 100 Z" fill="#fe4167" fillOpacity={0.12} />

        {/* Frame - bottom bar */}
        <path d="M120 210 L130 205 L180 205 L170 210 Z" fill="#fe4167" fillOpacity={0.15} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.4} />
        <path d="M170 210 L180 205 L180 208 L170 213 Z" fill="#fe4167" fillOpacity={0.2} />
        <path d="M120 210 L120 213 L170 213 L170 210 Z" fill="#fe4167" fillOpacity={0.12} />

        {/* Vertical posts */}
        <line x1="125" y1="103" x2="125" y2="210" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.25} />
        <line x1="165" y1="103" x2="165" y2="210" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.25} />

        {/* Glass - top bulb */}
        <path d="M128 108 C128 108, 128 140, 145 155" fill="none" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.3} />
        <path d="M162 108 C162 108, 162 140, 145 155" fill="none" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.3} />

        {/* Glass - bottom bulb */}
        <path d="M128 205 C128 205, 128 173, 145 158" fill="none" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.3} />
        <path d="M162 205 C162 205, 162 173, 145 158" fill="none" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.3} />

        {/* Sand in top - animated shrinking */}
        <motion.path
          d="M132 115 L158 115 L145 145 Z"
          fill="#fe4167"
          animate={{ fillOpacity: [0.2, 0.06, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Sand stream - center */}
        <motion.line
          x1="145" y1="150" x2="145" y2="165"
          stroke="#fe4167" strokeWidth={1.5}
          animate={{ strokeOpacity: [0.1, 0.45, 0.1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        {/* Sand in bottom - animated growing */}
        <motion.path
          d="M133 200 L157 200 L145 178 Z"
          fill="#fe4167"
          animate={{ fillOpacity: [0.06, 0.25, 0.06] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Sand particles falling */}
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={`sand-${i}`}
            cx={143 + i * 2}
            cy={155}
            r={0.8}
            fill="#fe4167"
            animate={{ y: [0, 12, 0], opacity: [0, 0.5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </motion.g>

      {/* Declining chart - left side */}
      <motion.g animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        {/* Chart axes */}
        <line x1="55" y1="130" x2="55" y2="190" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.25} />
        <line x1="55" y1="190" x2="105" y2="190" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.25} />

        {/* Declining line */}
        <motion.path
          d="M60 140 L72 148 L82 155 L92 168 L100 185"
          fill="none" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.35}
          strokeLinecap="round" strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Down arrow */}
        <motion.g animate={{ y: [0, 3, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <line x1="97" y1="178" x2="102" y2="188" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} strokeLinecap="round" />
          <line x1="102" y1="188" x2="98" y2="184" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} strokeLinecap="round" />
          <line x1="102" y1="188" x2="105" y2="183" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} strokeLinecap="round" />
        </motion.g>

        {/* Grid lines */}
        {[0, 1, 2].map((i) => (
          <line key={`grid-${i}`} x1="55" y1={145 + i * 18} x2="105" y2={145 + i * 18} stroke="#fe4167" strokeWidth={0.3} strokeOpacity={0.15} />
        ))}
      </motion.g>

      {/* Clock floating - right side */}
      <motion.g
        animate={{ rotate: [0, 5, -5, 0], y: [0, -3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "230px 140px" }}
      >
        <circle cx="230" cy="140" r="20" fill="#fe4167" fillOpacity={0.04} stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.25} />
        <circle cx="230" cy="140" r="17" fill="none" stroke="#fe4167" strokeWidth={0.5} strokeOpacity={0.15} />
        {/* Hour markers */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
          <line
            key={angle}
            x1={230 + 15 * Math.cos((angle * Math.PI) / 180)}
            y1={140 + 15 * Math.sin((angle * Math.PI) / 180)}
            x2={230 + 17 * Math.cos((angle * Math.PI) / 180)}
            y2={140 + 17 * Math.sin((angle * Math.PI) / 180)}
            stroke="#fe4167" strokeWidth={angle % 90 === 0 ? 1.5 : 0.8} strokeOpacity={0.3} strokeLinecap="round"
          />
        ))}
        {/* Hour hand */}
        <motion.line
          x1="230" y1="140" x2="230" y2="128"
          stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.4} strokeLinecap="round"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "230px 140px" }}
        />
        {/* Minute hand */}
        <motion.line
          x1="230" y1="140" x2="240" y2="140"
          stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} strokeLinecap="round"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "230px 140px" }}
        />
        <circle cx="230" cy="140" r="2" fill="#fe4167" fillOpacity={0.3} />
      </motion.g>

      {/* Floating missed opportunity icons */}
      <motion.g animate={{ y: [0, -8, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
        {/* Star */}
        <path d="M80 85 L82 80 L84 85 L89 85 L85 88 L87 93 L82 90 L77 93 L79 88 L75 85 Z" fill="#fe4167" fillOpacity={0.1} stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.25} />
      </motion.g>

      <motion.g animate={{ y: [0, -6, 0], opacity: [0.15, 0.45, 0.15] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
        {/* Heart */}
        <path d="M215 80 C215 77, 219 75, 221 78 C223 75, 227 77, 227 80 C227 84, 221 88, 221 88 C221 88, 215 84, 215 80 Z" fill="#fe4167" fillOpacity={0.1} stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.2} />
      </motion.g>

      <motion.g animate={{ y: [0, -5, 0], opacity: [0.2, 0.5, 0.2] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
        {/* Cross */}
        <line x1="145" y1="72" x2="145" y2="82" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.25} strokeLinecap="round" />
        <line x1="140" y1="77" x2="150" y2="77" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.25} strokeLinecap="round" />
      </motion.g>
    </svg>
  );
};

export default ImpactLostIllustration;
