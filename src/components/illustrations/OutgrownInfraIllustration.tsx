import { motion } from "framer-motion";

const OutgrownInfraIllustration = () => {
  return (
    <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* Isometric floor */}
      <path d="M150 260 L35 200 L150 140 L265 200 Z" fill="#fe4167" fillOpacity={0.04} />

      {/* Server rack 1 - tall, left */}
      <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        {/* Front face */}
        <path d="M80 195 L80 115 L120 95 L120 175 Z" fill="#fe4167" fillOpacity={0.07} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} />
        {/* Top face */}
        <path d="M80 115 L120 95 L148 110 L108 130 Z" fill="#fe4167" fillOpacity={0.04} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.2} />
        {/* Side face */}
        <path d="M120 95 L148 110 L148 190 L120 175 Z" fill="#fe4167" fillOpacity={0.09} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.2} />

        {/* Server slots - horizontal lines */}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`slot-${i}`} x1="84" y1={128 + i * 14} x2="116" y2={113 + i * 14} stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.2} />
        ))}

        {/* Drive bays */}
        {[0, 1, 2, 3].map((i) => (
          <rect key={`bay-${i}`} x="87" y={120 + i * 14} width="8" height="8" rx="1" fill="#fe4167" fillOpacity={0.06} stroke="#fe4167" strokeWidth={0.5} strokeOpacity={0.2} />
        ))}

        {/* LED indicators */}
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.circle
            key={`led-${i}`}
            cx="110"
            cy={120 + i * 14}
            r="2"
            fill="#fe4167"
            animate={{ fillOpacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 1 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </motion.g>

      {/* Server rack 2 - medium, right */}
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}>
        <path d="M160 200 L160 135 L195 118 L195 183 Z" fill="#fe4167" fillOpacity={0.07} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} />
        <path d="M160 135 L195 118 L220 132 L185 149 Z" fill="#fe4167" fillOpacity={0.04} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.2} />
        <path d="M195 118 L220 132 L220 197 L195 183 Z" fill="#fe4167" fillOpacity={0.09} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.2} />

        {[0, 1, 2].map((i) => (
          <line key={`slot2-${i}`} x1="164" y1={148 + i * 16} x2="191" y2={132 + i * 16} stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.2} />
        ))}

        {[0, 1, 2].map((i) => (
          <rect key={`bay2-${i}`} x="167" y={140 + i * 16} width="7" height="10" rx="1" fill="#fe4167" fillOpacity={0.06} stroke="#fe4167" strokeWidth={0.5} strokeOpacity={0.2} />
        ))}

        {[0, 1, 2].map((i) => (
          <motion.circle
            key={`led2-${i}`}
            cx="185"
            cy={140 + i * 16}
            r="2"
            fill="#fe4167"
            animate={{ fillOpacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: 0.8 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </motion.g>

      {/* Cables between servers */}
      <motion.path
        d="M120 155 C135 155, 140 165, 160 160"
        fill="none" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.2}
        strokeDasharray="3 3"
        animate={{ strokeDashoffset: [0, -12] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
      <motion.path
        d="M120 170 C130 175, 145 172, 160 172"
        fill="none" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.15}
        strokeDasharray="3 3"
        animate={{ strokeDashoffset: [0, -12] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
      />
      <motion.path
        d="M148 140 C152 145, 155 148, 160 148"
        fill="none" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.15}
        strokeDasharray="2 3"
        animate={{ strokeDashoffset: [0, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />

      {/* Warning triangle - floating */}
      <motion.g
        animate={{ y: [0, -6, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M150 75 L160 92 L140 92 Z" fill="#fe4167" fillOpacity={0.1} stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.5} />
        <line x1="150" y1="80" x2="150" y2="86" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.5} />
        <circle cx="150" cy="89" r="1.2" fill="#fe4167" fillOpacity={0.5} />
      </motion.g>

      {/* Gear 1 - spinning */}
      <motion.g
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "235px 105px" }}
      >
        <circle cx="235" cy="105" r="12" fill="none" stroke="#fe4167" strokeWidth={1} strokeOpacity={0.2} />
        <circle cx="235" cy="105" r="5" fill="#fe4167" fillOpacity={0.06} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.2} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <line
            key={angle}
            x1={235 + 12 * Math.cos((angle * Math.PI) / 180)}
            y1={105 + 12 * Math.sin((angle * Math.PI) / 180)}
            x2={235 + 16 * Math.cos((angle * Math.PI) / 180)}
            y2={105 + 16 * Math.sin((angle * Math.PI) / 180)}
            stroke="#fe4167" strokeWidth={2.5} strokeOpacity={0.2} strokeLinecap="round"
          />
        ))}
      </motion.g>

      {/* Gear 2 - spinning opposite */}
      <motion.g
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "60px 100px" }}
      >
        <circle cx="60" cy="100" r="9" fill="none" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.18} />
        <circle cx="60" cy="100" r="3.5" fill="#fe4167" fillOpacity={0.05} stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.15} />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <line
            key={angle}
            x1={60 + 9 * Math.cos((angle * Math.PI) / 180)}
            y1={100 + 9 * Math.sin((angle * Math.PI) / 180)}
            x2={60 + 12.5 * Math.cos((angle * Math.PI) / 180)}
            y2={100 + 12.5 * Math.sin((angle * Math.PI) / 180)}
            stroke="#fe4167" strokeWidth={2} strokeOpacity={0.18} strokeLinecap="round"
          />
        ))}
      </motion.g>

      {/* Scattered documents */}
      <motion.g animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} style={{ transformOrigin: "100px 210px" }}>
        <rect x="90" y="205" width="14" height="10" rx="1" fill="white" stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.2} transform="rotate(-15 97 210)" />
        <line x1="93" y1="208" x2="101" y2="206" stroke="#fe4167" strokeWidth={0.4} strokeOpacity={0.2} />
      </motion.g>
      <motion.g animate={{ rotate: [3, -1, 3] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} style={{ transformOrigin: "200px 215px" }}>
        <rect x="193" y="210" width="14" height="10" rx="1" fill="white" stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.2} transform="rotate(10 200 215)" />
        <line x1="196" y1="213" x2="204" y2="214" stroke="#fe4167" strokeWidth={0.4} strokeOpacity={0.2} />
      </motion.g>

      {/* Loading bar on server 2 */}
      <rect x="165" y="176" width="24" height="3" rx="1" fill="#fe4167" fillOpacity={0.06} stroke="#fe4167" strokeWidth={0.5} strokeOpacity={0.2} />
      <motion.rect x="165" y="176" height="3" rx="1" fill="#fe4167"
        animate={{ width: [0, 24, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        fillOpacity={0.2}
      />

      {/* Error X marks */}
      <motion.g animate={{ opacity: [0, 0.6, 0] }} transition={{ duration: 3, repeat: Infinity, delay: 1 }}>
        <line x1="240" y1="155" x2="247" y2="162" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.4} strokeLinecap="round" />
        <line x1="247" y1="155" x2="240" y2="162" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.4} strokeLinecap="round" />
      </motion.g>
    </svg>
  );
};

export default OutgrownInfraIllustration;
