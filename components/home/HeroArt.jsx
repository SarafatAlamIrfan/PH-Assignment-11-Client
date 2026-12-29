// flat illustrations for the three hero slides (drawn in SVG so they always load)

export function PumpScene() {
  return (
    <svg viewBox="0 0 480 400" className="h-full w-full" role="img" aria-label="A solar powered water pump in a village field">
      <circle cx="380" cy="80" r="46" fill="#f4b23e" />
      <circle cx="380" cy="80" r="70" fill="#f4b23e" opacity="0.15" />
      {/* fields */}
      <path d="M0 290 Q120 250 240 280 T480 270 V400 H0Z" fill="#0e7c5b" />
      <path d="M0 330 Q140 300 260 325 T480 320 V400 H0Z" fill="#0a5c44" />
      {[40, 90, 140, 190].map((x) => (
        <path key={x} d={`M${x} 400 L${x + 60} 300`} stroke="#14231c" strokeOpacity="0.18" strokeWidth="3" />
      ))}
      {/* house */}
      <rect x="44" y="214" width="78" height="58" rx="4" fill="#f3f5f1" />
      <path d="M36 218 L83 180 L130 218Z" fill="#d9553b" />
      <rect x="74" y="238" width="18" height="34" fill="#14231c" />
      {/* solar panel */}
      <rect x="236" y="250" width="8" height="40" fill="#f3f5f1" />
      <g transform="rotate(-14 240 230)">
        <rect x="180" y="206" width="120" height="50" rx="4" fill="#14231c" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={186 + i * 29} y="212" width="24" height="38" rx="2" fill="#2f7bd6" opacity="0.85" />
        ))}
      </g>
      {/* pump and tank */}
      <rect x="330" y="150" width="70" height="56" rx="8" fill="#f3f5f1" />
      <rect x="330" y="168" width="70" height="8" fill="#0e7c5b" />
      <rect x="342" y="206" width="8" height="84" fill="#f3f5f1" />
      <rect x="380" y="206" width="8" height="84" fill="#f3f5f1" />
      <path d="M400 190 H430 V250" stroke="#f3f5f1" strokeWidth="8" fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${426 + i * 2} ${262 + i * 16} q4 8 0 12 q-4 -4 0 -12z`} fill="#7cc6ff" />
      ))}
      {/* sun rays to panel */}
      <path d="M350 110 L290 200" stroke="#f4b23e" strokeWidth="2" strokeDasharray="6 8" />
    </svg>
  );
}

export function LibraryScene() {
  const books = [
    ["#d9553b", 26], ["#f4b23e", 20], ["#0e7c5b", 30], ["#2f7bd6", 22], ["#f3f5f1", 18],
    ["#d9553b", 24], ["#0e7c5b", 20], ["#f4b23e", 28],
  ];
  return (
    <svg viewBox="0 0 480 400" className="h-full w-full" role="img" aria-label="Children reading in a community library">
      <rect x="40" y="40" width="250" height="300" rx="12" fill="#0a5c44" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <rect x="52" y={128 + row * 96} width="226" height="8" fill="#14231c" opacity="0.5" />
          {(() => {
            let x = 60;
            return books.map(([color, w], i) => {
              const h = 62 + ((i + row) % 3) * 8;
              const el = (
                <rect key={i} x={x} y={128 + row * 96 - h} width={w} height={h} rx="3" fill={color} />
              );
              x += w + 4;
              return el;
            });
          })()}
        </g>
      ))}
      {/* lamp */}
      <path d="M380 60 V120" stroke="#f3f5f1" strokeWidth="4" />
      <path d="M350 150 L380 116 L410 150Z" fill="#f4b23e" />
      <path d="M330 340 L352 150 H408 L430 340Z" fill="#f4b23e" opacity="0.12" />
      {/* kids reading */}
      <circle cx="350" cy="246" r="22" fill="#f3f5f1" />
      <rect x="322" y="270" width="56" height="70" rx="20" fill="#d9553b" />
      <circle cx="420" cy="262" r="18" fill="#f3f5f1" />
      <rect x="398" y="282" width="44" height="58" rx="18" fill="#2f7bd6" />
      <path d="M330 296 h40 l-6 24 h-28z" fill="#f4b23e" />
      <path d="M402 306 h34 l-5 20 h-24z" fill="#f3f5f1" />
      <rect x="20" y="340" width="440" height="10" rx="5" fill="#f3f5f1" opacity="0.25" />
    </svg>
  );
}

export function CommunityScene() {
  return (
    <svg viewBox="0 0 480 400" className="h-full w-full" role="img" aria-label="Many people adding coins to one shared jar">
      <path d="M0 340 Q240 300 480 340 V400 H0Z" fill="#0a5c44" />
      {/* jar */}
      <path d="M170 140 H310 V150 Q340 170 340 210 V320 Q340 344 316 344 H164 Q140 344 140 320 V210 Q140 170 170 150Z" fill="#f3f5f1" opacity="0.18" stroke="#f3f5f1" strokeWidth="4" />
      <rect x="162" y="122" width="156" height="22" rx="8" fill="#f3f5f1" />
      {/* coins inside */}
      {[
        [190, 318], [232, 318], [274, 318], [300, 300], [210, 296], [252, 296], [176, 276],
        [230, 274], [276, 272], [204, 252], [252, 250], [300, 250], [228, 228],
      ].map(([x, y], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="20" ry="11" fill="#f4b23e" />
          <ellipse cx={x} cy={y - 2} rx="12" ry="5" fill="#ffffff" opacity="0.35" />
        </g>
      ))}
      {/* falling coins */}
      {[[240, 70], [205, 38], [276, 20]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="16" ry="9" fill="#f4b23e" />
      ))}
      {/* people */}
      {[
        [60, "#d9553b"], [112, "#2f7bd6"], [380, "#f4b23e"], [430, "#f3f5f1"],
      ].map(([x, color], i) => (
        <g key={i}>
          <circle cx={x} cy={262} r="18" fill="#f3f5f1" />
          <rect x={x - 22} y={284} width="44" height="64" rx="18" fill={color} />
        </g>
      ))}
      <path d="M128 300 L150 280" stroke="#f3f5f1" strokeWidth="8" strokeLinecap="round" />
      <path d="M364 300 L336 278" stroke="#f3f5f1" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}
