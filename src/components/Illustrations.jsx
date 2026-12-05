import React from 'react';

export function BrandLogo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#FEF3C7" stroke="#16A34A" strokeWidth="2.5" />
      <circle cx="24" cy="25" r="14" fill="#38BDF8" />
      <path
        d="M14 23C17 19 21 20 22 24C23 28 19 32 15 30C12 28.5 12 25 14 23Z"
        fill="#22C55E"
      />
      <path
        d="M27 18C31 17 35 20 35 25C35 29 31 32 28 30C25 28 24 21 27 18Z"
        fill="#16A34A"
      />
      <path d="M24 12C24 7 29 5 33 6C32 10 28 12 24 12Z" fill="#15803D" />
      <path d="M24 12C23 8 19 6 16 7C17 10 20 12 24 12Z" fill="#4ADE80" />
      <circle cx="38" cy="11" r="3" fill="#F59E0B" />
    </svg>
  );
}

export function HeroWorldIllustration() {
  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Animated sunlit world with rainbow, smiling sun, wind turbines, solar house, flowers, and Riya exploring nature"
    >
      <defs>
        <linearGradient id="heroSky" x1="320" y1="0" x2="320" y2="420" gradientUnits="userSpaceOnUse">
          <stop stopColor="#BAE6FD" />
          <stop offset="0.58" stopColor="#FEF9C3" />
          <stop offset="1" stopColor="#DCFCE7" />
        </linearGradient>
        <linearGradient id="hillBack" x1="0" y1="260" x2="640" y2="460" gradientUnits="userSpaceOnUse">
          <stop stopColor="#86EFAC" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
        <linearGradient id="hillFront" x1="0" y1="310" x2="640" y2="480" gradientUnits="userSpaceOnUse">
          <stop stopColor="#22C55E" />
          <stop offset="1" stopColor="#16A34A" />
        </linearGradient>
      </defs>

      <rect x="14" y="14" width="612" height="452" rx="38" fill="url(#heroSky)" />

      {/* Gentle Rainbow Arc */}
      <path
        d="M80 270C125 130 345 110 420 250"
        stroke="#FB7185"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.28"
      />
      <path
        d="M92 274C135 144 338 126 408 254"
        stroke="#FBBF24"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.28"
      />
      <path
        d="M104 278C145 158 331 142 396 258"
        stroke="#38BDF8"
        strokeWidth="12"
        strokeLinecap="round"
        opacity="0.28"
      />

      {/* Rotating Smiling Sun */}
      <g transform="translate(510, 104)">
        <circle cx="0" cy="0" r="48" fill="#FDE68A" opacity="0.7" className="anim-pulse-glow" />
        <g className="anim-sun-spin">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={angle}
              x="-4.5"
              y="-66"
              width="9"
              height="18"
              rx="4.5"
              fill="#F59E0B"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        <circle cx="0" cy="0" r="35" fill="#FBBF24" />
        <circle cx="-10" cy="-4" r="3.6" fill="#78350F" />
        <circle cx="10" cy="-4" r="3.6" fill="#78350F" />
        <circle cx="-16" cy="3" r="4.5" fill="#FB923C" opacity="0.5" />
        <circle cx="16" cy="3" r="4.5" fill="#FB923C" opacity="0.5" />
        <path d="M-8 8C-4 13 4 13 8 8" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
      </g>

      {/* Drifting Clouds */}
      <g className="anim-cloud">
        <path
          d="M84 108H182C194 108 204 98 204 86C204 75 194 65 182 65C178 49 163 38 146 38C126 38 110 53 108 72C94 73 84 84 84 97V108Z"
          fill="#FFFFFF"
        />
      </g>
      <g className="anim-cloud-delay">
        <path
          d="M276 146H354C364 146 372 138 372 129C372 119 364 112 354 112C350 99 338 91 324 91C308 91 295 103 293 118C283 119 276 127 276 137V146Z"
          fill="#FFFFFF"
          opacity="0.92"
        />
      </g>

      {/* Back Rolling Hill */}
      <path
        d="M14 316C140 240 275 252 390 290C495 324 565 270 626 284V428C626 449 609 466 588 466H52C31 466 14 449 14 428V316Z"
        fill="url(#hillBack)"
      />

      {/* Spinning Wind Turbines */}
      {[
        { x: 138, y: 204, scale: 0.92 },
        { x: 215, y: 226, scale: 0.72 },
      ].map((t, idx) => (
        <g key={idx} transform={`translate(${t.x}, ${t.y}) scale(${t.scale})`}>
          <rect x="-3.5" y="0" width="7" height="88" rx="3.5" fill="#F8FAFC" />
          <g className="anim-turbine">
            {[0, 120, 240].map((rot) => (
              <path
                key={rot}
                d="M0 0L-5 -42C-5 -45 5 -45 5 -42L0 0Z"
                fill="#FFFFFF"
                stroke="#BAE6FD"
                strokeWidth="1.2"
                transform={`rotate(${rot})`}
              />
            ))}
            <circle cx="0" cy="0" r="6.5" fill="#0EA5E9" />
          </g>
        </g>
      ))}

      {/* Front Rolling Hill */}
      <path
        d="M14 366C155 318 290 364 425 338C510 322 575 334 626 350V428C626 449 609 466 588 466H52C31 466 14 449 14 428V366Z"
        fill="url(#hillFront)"
      />

      {/* Cute Solar House */}
      <g transform="translate(442, 266)">
        <rect x="16" y="42" width="102" height="66" rx="12" fill="#FFFBEB" />
        <path d="M4 46L67 6L130 46H4Z" fill="#0284C7" />
        <polygon points="24,42 67,14 110,42" fill="#38BDF8" stroke="#E0F2FE" strokeWidth="2" />
        <line x1="67" y1="14" x2="67" y2="42" stroke="#E0F2FE" strokeWidth="2" />
        <line x1="45" y1="28" x2="89" y2="28" stroke="#E0F2FE" strokeWidth="2" />
        <rect x="34" y="64" width="24" height="44" rx="8" fill="#F97316" />
        <rect x="74" y="62" width="28" height="24" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
      </g>

      {/* Playful Flowers on Hill */}
      {[
        { x: 64, y: 404, petal: '#FB7185' },
        { x: 185, y: 422, petal: '#FBBF24' },
        { x: 424, y: 418, petal: '#FB923C' },
        { x: 564, y: 406, petal: '#F43F5E' },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
          <g className="anim-sway">
            <rect x="-1.5" y="0" width="3" height="20" rx="1.5" fill="#15803D" />
            <circle cx="-6" cy="-2" r="5" fill={f.petal} />
            <circle cx="6" cy="-2" r="5" fill={f.petal} />
            <circle cx="0" cy="-8" r="5" fill={f.petal} />
            <circle cx="0" cy="4" r="5" fill={f.petal} />
            <circle cx="0" cy="-2" r="4" fill="#FEF08A" />
          </g>
        </g>
      ))}

      {/* Upgraded Cheerful Riya Character */}
      <g transform="translate(255, 206)">
        <g className="anim-float-slow">
          <circle cx="62" cy="96" r="78" fill="#FFFFFF" opacity="0.38" />
          {/* Backpack */}
          <rect x="24" y="96" width="74" height="66" rx="24" fill="#0EA5E9" />
          {/* Bright Sunny Tunic */}
          <rect x="33" y="94" width="56" height="74" rx="22" fill="#F59E0B" />
          <circle cx="61" cy="122" r="12" fill="#DCFCE7" />
          <path d="M55 123C59 115 66 115 67 122C63 128 57 128 55 123Z" fill="#16A34A" />
          {/* Waving Hand */}
          <path d="M34 108C14 96 9 76 18 66" stroke="#FDBA74" strokeWidth="12" strokeLinecap="round" />
          <circle cx="18" cy="64" r="8" fill="#FDBA74" />
          {/* Magnifying Leaf */}
          <path d="M88 108C108 102 117 90 113 77" stroke="#FDBA74" strokeWidth="12" strokeLinecap="round" />
          <circle cx="115" cy="68" r="16" fill="#DCFCE7" stroke="#15803D" strokeWidth="4" />
          <path d="M108 71C112 61 120 60 122 69C118 75 111 75 108 71Z" fill="#22C55E" />
          {/* Hair & Cute Hair Clips */}
          <circle cx="61" cy="54" r="37" fill="#1E293B" />
          <circle cx="26" cy="48" r="14" fill="#1E293B" />
          <circle cx="96" cy="48" r="14" fill="#1E293B" />
          <circle cx="34" cy="44" r="4.5" fill="#FB7185" />
          <circle cx="88" cy="44" r="4.5" fill="#FB7185" />
          {/* Face */}
          <circle cx="61" cy="58" r="29" fill="#FDBA74" />
          <path d="M32 52C37 31 85 31 90 52C78 41 44 41 32 52Z" fill="#1E293B" />
          <circle cx="50" cy="58" r="3.8" fill="#122620" />
          <circle cx="72" cy="58" r="3.8" fill="#122620" />
          <circle cx="51" cy="57" r="1.2" fill="#FFFFFF" />
          <circle cx="73" cy="57" r="1.2" fill="#FFFFFF" />
          <circle cx="42" cy="66" r="4.8" fill="#FB7185" opacity="0.5" />
          <circle cx="80" cy="66" r="4.8" fill="#FB7185" opacity="0.5" />
          <path d="M51 69C56 76 66 76 71 69" stroke="#122620" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Cute Microbe Companion */}
      <g transform="translate(86, 368)">
        <g className="anim-float-gentle">
          <circle cx="26" cy="26" r="22" fill="#A7F3D0" stroke="#059669" strokeWidth="3.2" />
          <circle cx="19" cy="23" r="3" fill="#064E3B" />
          <circle cx="33" cy="23" r="3" fill="#064E3B" />
          <path d="M20 31C24 35 28 35 32 31" stroke="#064E3B" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      </g>

      {/* Twinkling Stars & Sparkles */}
      <path d="M114 166L118 176L128 180L118 184L114 194L110 184L100 180L110 176Z" fill="#FBBF24" className="anim-twinkle" />
      <path d="M402 162L405 170L413 173L405 176L402 184L399 176L391 173L399 170Z" fill="#38BDF8" className="anim-twinkle" />
      <circle cx="564" cy="222" r="6" fill="#22C55E" className="anim-pulse-glow" />
    </svg>
  );
}

export function CharacterPortrait({ id }) {
  if (id === 'dr-root') {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-label="Dr. Root character illustration">
        <rect width="120" height="120" rx="28" fill="#FEF3C7" />
        <circle cx="96" cy="24" r="14" fill="#FDE047" opacity="0.7" />
        <g transform="translate(14, 14)">
          <g className="anim-float-gentle">
            {/* Sprout Hat */}
            <path d="M48 16C42 2 62 0 64 16Z" fill="#22C55E" />
            <path d="M44 18C30 7 22 16 36 26Z" fill="#16A34A" />
            {/* Root Body */}
            <rect x="20" y="24" width="54" height="66" rx="25" fill="#D97706" />
            <rect x="27" y="32" width="40" height="46" rx="18" fill="#FDE68A" />
            {/* Friendly Glasses */}
            <circle cx="38" cy="52" r="8.5" fill="#FFFFFF" stroke="#122620" strokeWidth="2.8" />
            <circle cx="56" cy="52" r="8.5" fill="#FFFFFF" stroke="#122620" strokeWidth="2.8" />
            <line x1="46.5" y1="52" x2="47.5" y2="52" stroke="#122620" strokeWidth="2.8" />
            <circle cx="38" cy="52" r="2.8" fill="#122620" />
            <circle cx="56" cy="52" r="2.8" fill="#122620" />
            <path d="M41 66C45 71 50 71 54 66" stroke="#122620" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    );
  }

  if (id === 'tom') {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-label="Tom character illustration">
        <rect width="120" height="120" rx="28" fill="#E0F2FE" />
        <circle cx="24" cy="24" r="12" fill="#BAE6FD" />
        <g transform="translate(16, 16)">
          <g className="anim-float-slow">
            {/* Shirt */}
            <rect x="22" y="64" width="44" height="34" rx="16" fill="#0EA5E9" />
            <path d="M45 72L39 81H45L42 89L51 79H45Z" fill="#FDE047" />
            {/* Cap & Hair */}
            <circle cx="44" cy="38" r="24" fill="#92400E" />
            <path d="M22 28C28 13 60 13 66 28H22Z" fill="#F97316" />
            <rect x="44" y="24" width="28" height="7" rx="3.5" fill="#EA580C" />
            {/* Face */}
            <circle cx="44" cy="42" r="20" fill="#FDBA74" />
            <circle cx="37" cy="42" r="2.8" fill="#122620" />
            <circle cx="51" cy="42" r="2.8" fill="#122620" />
            <circle cx="32" cy="47" r="3.4" fill="#FB7185" opacity="0.45" />
            <circle cx="56" cy="47" r="3.4" fill="#FB7185" opacity="0.45" />
            <path d="M38 50C42 54 47 54 51 50" stroke="#122620" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    );
  }

  if (id === 'roger') {
    return (
      <svg viewBox="0 0 120 120" fill="none" aria-label="Roger character illustration">
        <rect width="120" height="120" rx="28" fill="#FFE4E6" />
        <circle cx="94" cy="92" r="14" fill="#FDE68A" opacity="0.8" />
        <g transform="translate(16, 16)">
          <g className="anim-float-gentle">
            {/* Eco Hoodie */}
            <rect x="22" y="64" width="44" height="34" rx="16" fill="#F43F5E" />
            <circle cx="44" cy="80" r="7" fill="#FEF08A" />
            {/* Curly Hair */}
            <circle cx="30" cy="24" r="10" fill="#334155" />
            <circle cx="44" cy="19" r="11" fill="#334155" />
            <circle cx="58" cy="24" r="10" fill="#334155" />
            <circle cx="25" cy="36" r="8" fill="#334155" />
            <circle cx="63" cy="36" r="8" fill="#334155" />
            {/* Face */}
            <circle cx="44" cy="42" r="20" fill="#FDBA74" />
            <circle cx="37" cy="42" r="2.8" fill="#122620" />
            <circle cx="51" cy="42" r="2.8" fill="#122620" />
            <path d="M37 49C41 55 47 55 51 49" stroke="#122620" strokeWidth="2.6" strokeLinecap="round" />
            {/* Cute Banana Peel Leaf Icon */}
            <path d="M68 64C76 60 80 68 74 74C68 74 66 68 68 64Z" fill="#FBBF24" />
          </g>
        </g>
      </svg>
    );
  }

  // Default: Riya
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-label="Riya character illustration">
      <rect width="120" height="120" rx="28" fill="#DCFCE7" />
      <circle cx="24" cy="24" r="14" fill="#FEF08A" />
      <g transform="translate(16, 14)">
        <g className="anim-float-slow">
          <rect x="22" y="66" width="44" height="34" rx="16" fill="#F59E0B" />
          <circle cx="44" cy="38" r="25" fill="#1E293B" />
          <circle cx="21" cy="34" r="9" fill="#1E293B" />
          <circle cx="67" cy="34" r="9" fill="#1E293B" />
          <circle cx="27" cy="31" r="3.5" fill="#FB7185" />
          <circle cx="61" cy="31" r="3.5" fill="#FB7185" />
          <circle cx="44" cy="42" r="20" fill="#FDBA74" />
          <path d="M24 38C28 24 60 24 64 38C56 30 32 30 24 38Z" fill="#1E293B" />
          <circle cx="37" cy="42" r="2.8" fill="#122620" />
          <circle cx="51" cy="42" r="2.8" fill="#122620" />
          <circle cx="32" cy="47" r="3.4" fill="#FB7185" opacity="0.5" />
          <circle cx="56" cy="47" r="3.4" fill="#FB7185" opacity="0.5" />
          <path d="M38 50C42 55 47 55 51 50" stroke="#122620" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function RiyaGuideIllustration({ activeCharacter = 'riya' }) {
  return (
    <svg viewBox="0 0 360 230" fill="none" aria-label="Illustrated CliDemy character crew in a meadow">
      <rect width="360" height="230" rx="28" fill="#ECFDF5" />
      <circle cx="68" cy="54" r="34" fill="#FEF08A" opacity="0.8" />
      <circle cx="294" cy="60" r="30" fill="#BAE6FD" opacity="0.7" />
      {/* Meadow Ground */}
      <path d="M0 174C110 150 240 186 360 162V230H0V174Z" fill="#86EFAC" />
      <path d="M0 196C130 176 260 206 360 188V230H0V196Z" fill="#22C55E" />

      {/* Flowers */}
      <circle cx="44" cy="194" r="6" fill="#FB7185" />
      <circle cx="318" cy="196" r="6" fill="#FBBF24" />
      <circle cx="176" cy="206" r="5" fill="#F97316" />

      {/* Riya */}
      <g transform={`translate(34, ${activeCharacter === 'riya' ? 40 : 50})`}>
        <g className="anim-float-slow">
          <rect x="20" y="76" width="48" height="58" rx="20" fill="#F59E0B" />
          <circle cx="44" cy="44" r="28" fill="#1E293B" />
          <circle cx="18" cy="39" r="10" fill="#1E293B" />
          <circle cx="70" cy="39" r="10" fill="#1E293B" />
          <circle cx="44" cy="47" r="22" fill="#FDBA74" />
          <path d="M22 42C26 26 62 26 66 42C56 34 32 34 22 42Z" fill="#1E293B" />
          <circle cx="36" cy="47" r="3" fill="#122620" />
          <circle cx="52" cy="47" r="3" fill="#122620" />
          <path d="M38 55C42 60 47 60 51 55" stroke="#122620" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      </g>

      {/* Dr. Root */}
      <g transform={`translate(116, ${activeCharacter === 'dr-root' ? 46 : 56})`}>
        <g className="anim-float-gentle">
          <path d="M40 16C34 2 52 0 54 16Z" fill="#22C55E" />
          <path d="M36 18C24 8 18 16 28 24Z" fill="#16A34A" />
          <rect x="16" y="24" width="52" height="72" rx="24" fill="#D97706" />
          <rect x="22" y="32" width="40" height="44" rx="16" fill="#FDE68A" />
          <circle cx="34" cy="50" r="8" fill="#FFFFFF" stroke="#122620" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="8" fill="#FFFFFF" stroke="#122620" strokeWidth="2.5" />
          <line x1="42" y1="50" x2="42" y2="50" stroke="#122620" strokeWidth="2.5" />
          <circle cx="34" cy="50" r="2.5" fill="#122620" />
          <circle cx="50" cy="50" r="2.5" fill="#122620" />
          <path d="M36 62C40 66 44 66 48 62" stroke="#122620" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Tom */}
      <g transform={`translate(194, ${activeCharacter === 'tom' ? 44 : 54})`}>
        <g className="anim-float-slow">
          <rect x="18" y="72" width="44" height="54" rx="18" fill="#0EA5E9" />
          <circle cx="40" cy="42" r="23" fill="#92400E" />
          <path d="M18 32C24 18 56 18 62 32H18Z" fill="#F97316" />
          <circle cx="40" cy="46" r="19" fill="#FDBA74" />
          <circle cx="33" cy="46" r="2.6" fill="#122620" />
          <circle cx="47" cy="46" r="2.6" fill="#122620" />
          <path d="M35 54C39 58 43 58 47 54" stroke="#122620" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>

      {/* Roger */}
      <g transform={`translate(264, ${activeCharacter === 'roger' ? 46 : 56})`}>
        <g className="anim-float-gentle">
          <rect x="18" y="70" width="44" height="54" rx="18" fill="#F43F5E" />
          <circle cx="26" cy="28" r="9" fill="#334155" />
          <circle cx="40" cy="23" r="10" fill="#334155" />
          <circle cx="54" cy="28" r="9" fill="#334155" />
          <circle cx="40" cy="45" r="19" fill="#FDBA74" />
          <circle cx="33" cy="45" r="2.6" fill="#122620" />
          <circle cx="47" cy="45" r="2.6" fill="#122620" />
          <path d="M34 53C38 58 43 58 47 53" stroke="#122620" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function ProgrammeIllustration({ id }) {
  if (id === 'solar-programme') {
    return (
      <svg viewBox="0 0 180 96" fill="none" aria-hidden="true">
        <rect width="180" height="96" rx="20" fill="#FEF3C7" />
        <circle cx="142" cy="28" r="16" fill="#F59E0B" className="anim-pulse-glow" />
        <path d="M0 70C55 58 120 78 180 64V96H0V70Z" fill="#4ADE80" />
        <g transform="translate(26, 30)">
          <rect x="34" y="34" width="8" height="28" fill="#64748B" />
          <polygon points="0,30 18,4 78,4 60,30" fill="#0284C7" stroke="#E0F2FE" strokeWidth="2" />
          <line x1="39" y1="4" x2="30" y2="30" stroke="#BAE6FD" strokeWidth="1.6" />
          <line x1="9" y1="17" x2="69" y2="17" stroke="#BAE6FD" strokeWidth="1.6" />
        </g>
        <circle cx="122" cy="76" r="8" fill="#16A34A" />
      </svg>
    );
  }

  if (id === 'ev-programme') {
    return (
      <svg viewBox="0 0 180 96" fill="none" aria-hidden="true">
        <rect width="180" height="96" rx="20" fill="#E0F2FE" />
        <rect x="0" y="72" width="180" height="24" fill="#334155" />
        <g transform="translate(36, 32)">
          <g className="anim-ev-glide">
            <rect x="6" y="16" width="84" height="24" rx="10" fill="#0EA5E9" />
            <path d="M20 16L32 2H66L78 16H20Z" fill="#38BDF8" />
            <path d="M46 21L42 28H47L45 35L52 26H47Z" fill="#FDE047" />
            <circle cx="24" cy="40" r="8" fill="#0F172A" />
            <circle cx="70" cy="40" r="8" fill="#0F172A" />
          </g>
        </g>
      </svg>
    );
  }

  if (id === 'shorts-programme') {
    return (
      <svg viewBox="0 0 180 96" fill="none" aria-hidden="true">
        <rect width="180" height="96" rx="20" fill="#FFE4E6" />
        <rect x="26" y="14" width="128" height="68" rx="16" fill="#FFFFFF" stroke="#FB7185" strokeWidth="2.5" />
        <circle cx="90" cy="48" r="18" fill="#F43F5E" />
        <polygon points="85,40 85,56 99,48" fill="#FFFFFF" />
        <circle cx="42" cy="28" r="5" fill="#FBBF24" className="anim-twinkle" />
        <circle cx="138" cy="68" r="5" fill="#38BDF8" className="anim-twinkle" />
      </svg>
    );
  }

  // microbes-programme
  return (
    <svg viewBox="0 0 180 96" fill="none" aria-hidden="true">
      <rect width="180" height="96" rx="20" fill="#DCFCE7" />
      <path d="M0 72C60 60 125 76 180 64V96H0V72Z" fill="#22C55E" />
      <g transform="translate(36, 18)">
        <g className="anim-float-slow">
          <circle cx="26" cy="26" r="22" fill="#6EE7B7" stroke="#059669" strokeWidth="3" />
          <circle cx="20" cy="23" r="2.6" fill="#064E3B" />
          <circle cx="32" cy="23" r="2.6" fill="#064E3B" />
          <path d="M21 31C24 34 28 34 31 31" stroke="#064E3B" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
      <g transform="translate(104, 30)">
        <g className="anim-float-gentle">
          <rect x="0" y="0" width="44" height="30" rx="15" fill="#A7F3D0" stroke="#0D9488" strokeWidth="2.8" />
          <circle cx="15" cy="14" r="2.2" fill="#134E4A" />
          <circle cx="29" cy="14" r="2.2" fill="#134E4A" />
          <path d="M18 20C21 22 24 22 27 20" stroke="#134E4A" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function WorldDioramaIllustration({ worldId }) {
  if (worldId === 'solar') {
    return (
      <svg viewBox="0 0 460 300" fill="none" aria-label="Solar City miniature diorama">
        <rect width="460" height="300" rx="26" fill="#FEF9C3" />
        <g className="anim-cloud">
          <path
            d="M52 74H122C130 74 136 68 136 60C136 52 130 46 122 46C118 35 108 28 96 28C82 28 70 39 68 53C59 54 52 60 52 67V74Z"
            fill="#FFFFFF"
          />
        </g>
        <g transform="translate(368, 72)">
          <circle cx="0" cy="0" r="42" fill="#FDE047" className="anim-pulse-glow" />
          <g className="anim-sun-spin">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <rect
                key={a}
                x="-3"
                y="-54"
                width="6"
                height="13"
                rx="3"
                fill="#F59E0B"
                transform={`rotate(${a})`}
              />
            ))}
          </g>
          <circle cx="0" cy="0" r="28" fill="#F59E0B" />
          <circle cx="-8" cy="-3" r="3" fill="#78350F" />
          <circle cx="8" cy="-3" r="3" fill="#78350F" />
          <path d="M-7 6C-3 10 3 10 7 6" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <path d="M0 212C120 185 300 228 460 194V300H0V212Z" fill="#4ADE80" />
        <path d="M0 242C150 220 310 258 460 232V300H0V242Z" fill="#16A34A" />
        {[58, 185, 310].map((x, idx) => (
          <g key={idx} transform={`translate(${x}, ${idx === 1 ? 132 : 148})`}>
            <rect x="40" y="42" width="10" height="44" fill="#64748B" />
            <polygon points="0,38 22,6 98,6 76,38" fill="#0284C7" stroke="#E0F2FE" strokeWidth="2.5" />
            <line x1="49" y1="6" x2="38" y2="38" stroke="#BAE6FD" strokeWidth="2" />
            <line x1="11" y1="22" x2="87" y2="22" stroke="#BAE6FD" strokeWidth="2" />
            <circle cx="22" cy="86" r="10" fill="#15803D" />
            <circle cx="68" cy="86" r="10" fill="#15803D" />
            <circle cx="45" cy="92" r="5" fill="#F97316" />
          </g>
        ))}
      </svg>
    );
  }

  if (worldId === 'ev') {
    return (
      <svg viewBox="0 0 460 300" fill="none" aria-label="EV Street miniature diorama">
        <rect width="460" height="300" rx="26" fill="#E0F2FE" />
        <circle cx="388" cy="58" r="24" fill="#FDE047" />
        <g className="anim-cloud">
          <path
            d="M72 80H142C150 80 156 74 156 66C156 58 150 52 142 52C138 40 127 32 114 32C99 32 87 44 85 58C77 59 72 65 72 72V80Z"
            fill="#FFFFFF"
          />
        </g>
        {[82, 365].map((x, idx) => (
          <g key={idx} transform={`translate(${x}, 115)`}>
            <rect x="16" y="48" width="10" height="46" rx="4" fill="#92400E" />
            <circle cx="21" cy="36" r="28" fill="#22C55E" />
          </g>
        ))}
        <rect x="0" y="205" width="460" height="95" fill="#334155" />
        <line
          x1="24"
          y1="252"
          x2="436"
          y2="252"
          stroke="#FDE047"
          strokeWidth="5"
          strokeDasharray="24 18"
          strokeLinecap="round"
        />
        <g transform="translate(115, 160)">
          <g className="anim-ev-glide">
            <rect x="12" y="26" width="152" height="46" rx="18" fill="#0EA5E9" />
            <path d="M36 28L56 4H122L144 28H36Z" fill="#38BDF8" />
            <path d="M46 25L61 9H86V25H46Z" fill="#E0F2FE" />
            <path d="M94 25V9H116L131 25H94Z" fill="#E0F2FE" />
            <path d="M88 36L80 49H88L84 60L96 45H88L88 36Z" fill="#FDE047" />
            <circle cx="48" cy="72" r="16" fill="#0F172A" />
            <circle cx="48" cy="72" r="7" fill="#CBD5E1" />
            <circle cx="128" cy="72" r="16" fill="#0F172A" />
            <circle cx="128" cy="72" r="7" fill="#CBD5E1" />
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 460 300" fill="none" aria-label="Microbes Forest miniature diorama">
      <rect width="460" height="300" rx="26" fill="#DCFCE7" />
      <circle cx="228" cy="54" r="24" fill="#FEF08A" opacity="0.8" />
      <path d="M0 220C140 190 315 230 460 195V300H0V220Z" fill="#22C55E" />
      <rect x="52" y="96" width="16" height="120" rx="8" fill="#92400E" />
      <circle cx="60" cy="84" r="44" fill="#16A34A" />
      <rect x="372" y="106" width="16" height="110" rx="8" fill="#92400E" />
      <circle cx="380" cy="92" r="40" fill="#15803D" />

      {/* Flowers */}
      <circle cx="105" cy="250" r="7" fill="#FB7185" />
      <circle cx="350" cy="252" r="7" fill="#FBBF24" />

      <g transform="translate(148, 86)">
        <g className="anim-float-slow">
          <circle cx="46" cy="46" r="38" fill="#6EE7B7" stroke="#059669" strokeWidth="4" />
          <circle cx="10" cy="36" r="8" fill="#34D399" />
          <circle cx="82" cy="54" r="8" fill="#34D399" />
          <circle cx="35" cy="42" r="4" fill="#064E3B" />
          <circle cx="57" cy="42" r="4" fill="#064E3B" />
          <path d="M36 55C42 62 50 62 56 55" stroke="#064E3B" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </g>

      <g transform="translate(262, 134)">
        <g className="anim-float-gentle">
          <rect x="6" y="6" width="64" height="46" rx="23" fill="#A7F3D0" stroke="#0D9488" strokeWidth="3.5" />
          <circle cx="28" cy="27" r="3.2" fill="#134E4A" />
          <circle cx="48" cy="27" r="3.2" fill="#134E4A" />
          <path d="M31 36C35 40 41 40 45 36" stroke="#134E4A" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>

      <path
        d="M222 190C222 190 242 216 242 228C242 239 233 248 222 248C211 248 202 239 202 228C202 216 222 190 222 190Z"
        fill="#38BDF8"
        className="anim-pulse-glow"
      />
    </svg>
  );
}

export function SectionDecorations({ variant = 'garden' }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
      aria-hidden="true"
    >
      {/* Left Floating Star/Flower */}
      <svg
        width="64"
        height="64"
        viewBox="0 0 64 64"
        style={{ position: 'absolute', top: '28px', left: '3%', opacity: 0.72 }}
        className="anim-twinkle"
      >
        <path
          d="M32 6L38 24L56 30L38 36L32 54L26 36L8 30L26 24Z"
          fill={variant === 'sky' ? '#38BDF8' : variant === 'coral' ? '#FB7185' : '#FBBF24'}
        />
      </svg>

      {/* Right Floating Leaf / Cloud */}
      <svg
        width="76"
        height="76"
        viewBox="0 0 76 76"
        style={{ position: 'absolute', top: '42px', right: '4%', opacity: 0.68 }}
        className="anim-float-gentle"
      >
        <path
          d="M16 54C16 28 38 14 62 16C60 40 46 60 22 60C18 60 16 57 16 54Z"
          fill={variant === 'sky' ? '#FBBF24' : '#4ADE80'}
        />
      </svg>
    </div>
  );
}

export function WaveDivider({ fill = '#ffffff', bg = 'transparent', flip = false }) {
  return (
    <div
      style={{
        lineHeight: 0,
        backgroundColor: bg,
        transform: flip ? 'rotate(180deg)' : undefined,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none" style={{ width: '100%', height: '54px' }}>
        <path
          d="M0 36C240 72 480 0 720 36C960 72 1200 0 1440 36V72H0V36Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
