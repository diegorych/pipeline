import { motion } from "framer-motion";

const SmallTeamsIllustration = () => {
  return (
    <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* Isometric floor */}
      <path d="M150 250 L40 195 L150 140 L260 195 Z" fill="#fe4167" fillOpacity={0.04} />

      {/* Desk - isometric box */}
      <g>
        {/* Desk top */}
        <path d="M100 170 L150 145 L210 175 L160 200 Z" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.25} />
        {/* Desk front */}
        <path d="M100 170 L100 185 L160 215 L160 200 Z" fill="#fe4167" fillOpacity={0.12} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.2} />
        {/* Desk side */}
        <path d="M160 200 L160 215 L210 190 L210 175 Z" fill="#fe4167" fillOpacity={0.06} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.15} />
        {/* Desk legs */}
        <line x1="100" y1="185" x2="100" y2="200" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.2} />
        <line x1="160" y1="215" x2="160" y2="230" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.2} />
        <line x1="210" y1="190" x2="210" y2="205" stroke="#fe4167" strokeWidth={1.5} strokeOpacity={0.2} />
      </g>

      {/* Laptop on desk */}
      <motion.g animate={{ y: [0, -1, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
        {/* Laptop base */}
        <path d="M130 165 L155 152 L180 167 L155 180 Z" fill="#fe4167" fillOpacity={0.15} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.35} />
        {/* Laptop screen */}
        <path d="M130 165 L130 145 L155 132 L155 152 Z" fill="#fe4167" fillOpacity={0.1} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} />
        {/* Screen content lines */}
        <line x1="135" y1="150" x2="148" y2="143" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.3} />
        <line x1="135" y1="154" x2="145" y2="149" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.2} />
        {/* Screen glow */}
        <motion.rect x="133" y="140" width="20" height="14" rx="1" fill="#fe4167"
          animate={{ fillOpacity: [0.03, 0.08, 0.03] }}
          transition={{ duration: 2, repeat: Infinity }}
          transform="skewY(-15) translate(0, 20)"
        />
      </motion.g>

      {/* Person 1 - center, standing behind desk */}
      <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        {/* Body */}
        <path d="M150 130 L144 150 L156 150 Z" fill="#fe4167" fillOpacity={0.12} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.3} />
        {/* Torso */}
        <rect x="144" y="120" width="12" height="12" rx="2" fill="#fe4167" fillOpacity={0.15} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.35} />
        {/* Head */}
        <circle cx="150" cy="112" r="8" fill="#fe4167" fillOpacity={0.1} stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.4} />
        {/* Eyes */}
        <circle cx="148" cy="111" r="1" fill="#fe4167" fillOpacity={0.4} />
        <circle cx="153" cy="111" r="1" fill="#fe4167" fillOpacity={0.4} />
        {/* Arms reaching out */}
        <line x1="144" y1="125" x2="134" y2="132" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.3} strokeLinecap="round" />
        <line x1="156" y1="125" x2="166" y2="132" stroke="#fe4167" strokeWidth={1.2} strokeOpacity={0.3} strokeLinecap="round" />
      </motion.g>

      {/* Person 2 - left side, smaller */}
      <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}>
        <path d="M85 178 L80 193 L90 193 Z" fill="#fe4167" fillOpacity={0.1} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
        <rect x="80" y="170" width="10" height="9" rx="2" fill="#fe4167" fillOpacity={0.12} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.3} />
        <circle cx="85" cy="164" r="6" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.35} />
        <circle cx="83.5" cy="163.5" r="0.8" fill="#fe4167" fillOpacity={0.35} />
        <circle cx="87" cy="163.5" r="0.8" fill="#fe4167" fillOpacity={0.35} />
      </motion.g>

      {/* Person 3 - right side */}
      <motion.g animate={{ y: [0, -2.5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}>
        <path d="M220 173 L215 188 L225 188 Z" fill="#fe4167" fillOpacity={0.1} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
        <rect x="215" y="165" width="10" height="9" rx="2" fill="#fe4167" fillOpacity={0.12} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.3} />
        <circle cx="220" cy="159" r="6" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={1} strokeOpacity={0.35} />
        <circle cx="218.5" cy="158.5" r="0.8" fill="#fe4167" fillOpacity={0.35} />
        <circle cx="222" cy="158.5" r="0.8" fill="#fe4167" fillOpacity={0.35} />
      </motion.g>

      {/* Stacked papers on desk */}
      <g>
        <path d="M170 162 L185 155 L195 160 L180 167 Z" fill="white" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
        <path d="M171 160 L186 153 L196 158 L181 165 Z" fill="white" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.2} />
        <path d="M172 158 L187 151 L197 156 L182 163 Z" fill="white" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.15} />
      </g>

      {/* Coffee cup */}
      <g>
        <ellipse cx="120" cy="160" rx="4" ry="2" fill="#fe4167" fillOpacity={0.15} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
        <path d="M116 160 L117 168 L123 168 L124 160" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.2} />
        {/* Steam */}
        <motion.path d="M119 157 Q120 154 121 157" fill="none" stroke="#fe4167" strokeWidth={0.6}
          animate={{ strokeOpacity: [0.1, 0.3, 0.1], y: [0, -2, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </g>

      {/* Chat bubbles floating */}
      <motion.g animate={{ y: [0, -5, 0], opacity: [0.3, 0.7, 0.3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
        <rect x="70" y="140" width="22" height="14" rx="4" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
        <line x1="75" y1="145" x2="87" y2="145" stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.3} />
        <line x1="75" y1="149" x2="83" y2="149" stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.2} />
        <path d="M80 154 L78 158 L84 154" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
      </motion.g>

      <motion.g animate={{ y: [0, -4, 0], opacity: [0.2, 0.6, 0.2] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}>
        <rect x="210" y="135" width="25" height="14" rx="4" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
        <line x1="215" y1="140" x2="230" y2="140" stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.3} />
        <line x1="215" y1="144" x2="225" y2="144" stroke="#fe4167" strokeWidth={0.6} strokeOpacity={0.2} />
        <path d="M225 149 L227 153 L221 149" fill="#fe4167" fillOpacity={0.08} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
      </motion.g>

      {/* Notification badges */}
      <motion.g animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }}>
        <circle cx="92" cy="140" r="4" fill="#fe4167" fillOpacity={0.3} />
        <text x="92" y="142" textAnchor="middle" fontSize="5" fill="#fe4167" fillOpacity={0.6} fontWeight="bold">3</text>
      </motion.g>

      <motion.g animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}>
        <circle cx="235" cy="135" r="4" fill="#fe4167" fillOpacity={0.3} />
        <text x="235" y="137" textAnchor="middle" fontSize="5" fill="#fe4167" fillOpacity={0.6} fontWeight="bold">7</text>
      </motion.g>

      {/* Email icon floating */}
      <motion.g animate={{ y: [0, -6, 0], opacity: [0.25, 0.6, 0.25] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}>
        <rect x="135" y="85" width="18" height="12" rx="2" fill="#fe4167" fillOpacity={0.06} stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.25} />
        <path d="M135 87 L144 94 L153 87" fill="none" stroke="#fe4167" strokeWidth={0.8} strokeOpacity={0.3} />
      </motion.g>
    </svg>
  );
};

export default SmallTeamsIllustration;
