export function CatPet() {
  return (
    <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Grass background */}
      <ellipse cx="80" cy="148" rx="68" ry="14" fill="#a8d888" opacity="0.6" />
      <ellipse cx="80" cy="145" rx="54" ry="10" fill="#b8e098" opacity="0.5" />

      {/* Body */}
      <ellipse cx="80" cy="110" rx="38" ry="32" fill="#e8e8e8" />
      <ellipse cx="80" cy="110" rx="38" ry="32" fill="url(#bodyGrad)" />

      {/* Belly */}
      <ellipse cx="80" cy="115" rx="22" ry="18" fill="#f5f5f5" />

      {/* Stripes on body */}
      <path d="M58 100 Q62 108 60 118" stroke="#c8c8c8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M102 100 Q98 108 100 118" stroke="#c8c8c8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Head */}
      <ellipse cx="80" cy="74" rx="32" ry="28" fill="#e8e8e8" />

      {/* Ears */}
      <path d="M52 60 L46 38 L64 52 Z" fill="#e8e8e8" />
      <path d="M108 60 L114 38 L96 52 Z" fill="#e8e8e8" />
      <path d="M54 58 L49 42 L63 53 Z" fill="#f4a0a8" opacity="0.8" />
      <path d="M106 58 L111 42 L97 53 Z" fill="#f4a0a8" opacity="0.8" />

      {/* Head stripes */}
      <path d="M72 50 Q76 46 80 50" stroke="#c8c8c8" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <path d="M70 56 Q75 51 80 55" stroke="#c8c8c8" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />

      {/* Eyes */}
      <ellipse cx="68" cy="72" rx="7" ry="7.5" fill="white" />
      <ellipse cx="92" cy="72" rx="7" ry="7.5" fill="white" />
      <ellipse cx="69" cy="73" rx="4.5" ry="5" fill="#4a9e3c" />
      <ellipse cx="93" cy="73" rx="4.5" ry="5" fill="#4a9e3c" />
      <ellipse cx="70" cy="72" rx="2.5" ry="3" fill="#222" />
      <ellipse cx="94" cy="72" rx="2.5" ry="3" fill="#222" />
      <circle cx="71" cy="71" r="1" fill="white" />
      <circle cx="95" cy="71" r="1" fill="white" />

      {/* Nose */}
      <path d="M77 80 L80 83 L83 80 Q80 77 77 80 Z" fill="#f4a0a8" />

      {/* Mouth */}
      <path d="M80 83 Q76 87 74 86" stroke="#888" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M80 83 Q84 87 86 86" stroke="#888" strokeWidth="1.2" strokeLinecap="round" fill="none" />

      {/* Whiskers */}
      <line x1="48" y1="78" x2="72" y2="80" stroke="#aaa" strokeWidth="1" opacity="0.8" />
      <line x1="46" y1="82" x2="70" y2="83" stroke="#aaa" strokeWidth="1" opacity="0.8" />
      <line x1="88" y1="80" x2="112" y2="78" stroke="#aaa" strokeWidth="1" opacity="0.8" />
      <line x1="90" y1="83" x2="114" y2="82" stroke="#aaa" strokeWidth="1" opacity="0.8" />

      {/* Paws */}
      <ellipse cx="58" cy="136" rx="14" ry="8" fill="#e8e8e8" />
      <ellipse cx="102" cy="136" rx="14" ry="8" fill="#e8e8e8" />
      <ellipse cx="55" cy="135" rx="4" ry="3" fill="#ddd" />
      <ellipse cx="61" cy="137" rx="4" ry="3" fill="#ddd" />
      <ellipse cx="99" cy="137" rx="4" ry="3" fill="#ddd" />
      <ellipse cx="105" cy="135" rx="4" ry="3" fill="#ddd" />

      {/* Tail */}
      <path d="M118 118 Q140 105 136 88 Q132 72 122 78" stroke="#e8e8e8" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M118 118 Q140 105 136 88 Q132 72 122 78" stroke="#d8d8d8" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.5" />

      {/* Blush */}
      <ellipse cx="61" cy="79" rx="6" ry="3.5" fill="#f4a0a8" opacity="0.4" />
      <ellipse cx="99" cy="79" rx="6" ry="3.5" fill="#f4a0a8" opacity="0.4" />

      <defs>
        <radialGradient id="bodyGrad" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#f0f0f0" />
          <stop offset="100%" stopColor="#d8d8d8" />
        </radialGradient>
      </defs>
    </svg>
  );
}
