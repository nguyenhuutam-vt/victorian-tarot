window.TAROT_ART = (() => {
  const ink = "#3a2416";
  const gold = "#c4a15a";
  const cream = "#f3e6c8";
  const paper = "#f7edd4";
  const rose = "#8b3a4a";
  const navy = "#24344a";
  const moss = "#3d4f38";
  const wine = "#6b2430";
  const skin = "#f0dcc0";
  const stone = "#d7c39a";

  function frame() {
    return `
      <rect x="6" y="6" width="288" height="468" rx="8" fill="none" stroke="${gold}" stroke-width="2.2"/>
      <rect x="12" y="12" width="276" height="456" rx="5" fill="none" stroke="${ink}" stroke-width="0.7" opacity="0.55"/>
      <path d="M22 28c10-12 22-12 32 0M246 28c10-12 22-12 32 0M22 452c10 12 22 12 32 0M246 452c10 12 22 12 32 0" fill="none" stroke="${gold}" stroke-width="1.2"/>
      <circle cx="28" cy="28" r="3.2" fill="${gold}"/>
      <circle cx="272" cy="28" r="3.2" fill="${gold}"/>
      <circle cx="28" cy="452" r="3.2" fill="${gold}"/>
      <circle cx="272" cy="452" r="3.2" fill="${gold}"/>
      <path d="M70 22h160M70 458h160" stroke="${gold}" stroke-width="0.8" opacity="0.8"/>
    `;
  }

  function banner(title) {
    return `
      <rect x="42" y="430" width="216" height="28" rx="2" fill="${wine}" stroke="${gold}" stroke-width="1"/>
      <text x="150" y="449" text-anchor="middle" font-family="Cinzel, serif" font-size="10.5" fill="${cream}" letter-spacing="1.1">${title}</text>
    `;
  }

  function roman(label) {
    return `<text x="150" y="42" text-anchor="middle" font-family="Cinzel, serif" font-size="13" fill="${gold}" letter-spacing="3">${label}</text>`;
  }

  function roses(x, y, s = 1) {
    return `
      <g transform="translate(${x} ${y}) scale(${s})">
        <circle cx="0" cy="0" r="5.2" fill="${rose}"/>
        <circle cx="0" cy="0" r="2.1" fill="${gold}"/>
        <path d="M0 5c-7 7-4 13 0 15 4-2 7-8 0-15z" fill="${moss}"/>
      </g>
    `;
  }

  function lady(x, y, dress, hair = wine) {
    return `
      <g transform="translate(${x} ${y})">
        <path d="M-12 -48c1-16 23-16 24 0 0 6-3 8-12 8s-12-2-12-8z" fill="${hair}" stroke="${ink}" stroke-width="0.6"/>
        <ellipse cx="0" cy="-44" rx="10" ry="12" fill="${skin}" stroke="${ink}" stroke-width="1.2"/>
        <circle cx="-3.4" cy="-45" r="1.1" fill="${ink}"/>
        <circle cx="3.4" cy="-45" r="1.1" fill="${ink}"/>
        <path d="M-3 -39c2 2 4 2 6 0" fill="none" stroke="${ink}" stroke-width="0.8"/>
        <path d="M-8 -36c-10 6-22 18-24 34 10-4 16-2 20 6 4-10 12-14 24-14s20 4 24 14c4-8 10-10 20-6-2-16-14-28-24-34-6 4-14 6-20 6s-14-2-20-6z" fill="${dress}" stroke="${ink}" stroke-width="1.1"/>
        <path d="M-22 10c-4 28-2 52 4 70h36c6-18 8-42 4-70-8 8-16 12-22 12s-14-4-22-12z" fill="${dress}" stroke="${ink}" stroke-width="1.1"/>
        <path d="M-28 8c-10 8-12 22-4 30M28 8c10 8 12 22 4 30" fill="none" stroke="${ink}" stroke-width="1.4"/>
      </g>
    `;
  }

  function gent(x, y, coat, hat = "top") {
    const hats = {
      top: `<rect x="-11" y="-70" width="22" height="18" fill="${navy}" stroke="${ink}"/><rect x="-16" y="-54" width="32" height="4" fill="${navy}" stroke="${ink}"/>`,
      cap: `<path d="M-12 -52c2-12 22-12 24 0v4h-24z" fill="${coat}" stroke="${ink}"/>`,
      crown: `<path d="M-14 -52h28l-3-12h-22z" fill="${gold}" stroke="${ink}"/><path d="M-12 -64l4-8 8 6 8-6 4 8" fill="${gold}" stroke="${ink}"/>`,
      none: "",
    };
    return `
      <g transform="translate(${x} ${y})">
        ${hats[hat] || ""}
        <ellipse cx="0" cy="-44" rx="10" ry="12" fill="${skin}" stroke="${ink}" stroke-width="1.2"/>
        <circle cx="-3.4" cy="-45" r="1.1" fill="${ink}"/>
        <circle cx="3.4" cy="-45" r="1.1" fill="${ink}"/>
        <path d="M-3 -39c2 2 4 2 6 0" fill="none" stroke="${ink}" stroke-width="0.8"/>
        <path d="M-10 -36h20v8h-20z" fill="${skin}"/>
        <path d="M-16 -28c-8 4-14 16-14 28h60c0-12-6-24-14-28-6 4-12 6-16 6s-10-2-16-6z" fill="${coat}" stroke="${ink}" stroke-width="1.1"/>
        <path d="M-14 0h28v78h-28z" fill="${coat}" stroke="${ink}" stroke-width="1.1"/>
        <path d="M-14 78h12v18h-12zM2 78h12v18H2z" fill="${navy}" stroke="${ink}"/>
        <path d="M-28 -8c-8 10-8 24 0 32M28 -8c8 10 8 24 0 32" fill="none" stroke="${ink}" stroke-width="1.4"/>
      </g>
    `;
  }

  const scenes = {
    fool() {
      return `
        <circle cx="214" cy="108" r="28" fill="#f0d48a" stroke="${gold}"/>
        <path d="M36 318 L150 168 L264 318 Z" fill="${stone}" stroke="${ink}"/>
        <path d="M58 318h184v52H58z" fill="#cbb892" stroke="${ink}"/>
        ${gent(132, 214, navy, "cap")}
        <path d="M154 196c22-6 34 8 26 22" fill="none" stroke="${ink}" stroke-width="1.5"/>
        <circle cx="186" cy="222" r="7" fill="${skin}" stroke="${ink}"/>
        <path d="M186 229v14M180 236h12" stroke="${ink}"/>
        ${roses(72, 250, 1.1)}${roses(230, 258, 0.95)}
      `;
    },
    magician() {
      return `
        <rect x="70" y="268" width="160" height="14" fill="#6b4a2a" stroke="${ink}"/>
        <rect x="84" y="282" width="10" height="58" fill="#6b4a2a"/>
        <rect x="206" y="282" width="10" height="58" fill="#6b4a2a"/>
        ${gent(150, 214, wine, "top")}
        <path d="M150 118v-26" stroke="${gold}" stroke-width="2"/>
        <circle cx="150" cy="86" r="9" fill="none" stroke="${gold}" stroke-width="1.6"/>
        <rect x="92" y="252" width="18" height="12" fill="${gold}" stroke="${ink}"/>
        <circle cx="150" cy="256" r="8" fill="none" stroke="${navy}" stroke-width="1.6"/>
        <path d="M186 248h20v16h-20z" fill="${navy}" stroke="${ink}"/>
        <path d="M112 246c10-12 18-12 26 0" fill="none" stroke="${moss}" stroke-width="1.5"/>
      `;
    },
    priestess() {
      return `
        <rect x="62" y="92" width="30" height="268" fill="${stone}" stroke="${ink}"/>
        <rect x="208" y="92" width="30" height="268" fill="#2a2a32" stroke="${ink}"/>
        <text x="77" y="220" text-anchor="middle" font-size="18" fill="${ink}" font-family="Cinzel, serif">B</text>
        <text x="223" y="220" text-anchor="middle" font-size="18" fill="${cream}" font-family="Cinzel, serif">J</text>
        <path d="M92 118c22 36 94 36 116 0" fill="none" stroke="${gold}" stroke-width="1.3"/>
        ${lady(150, 214, navy, "#1a1a22")}
        <path d="M128 168c0-30 44-30 44 0v16H128z" fill="#1a1a22" opacity="0.55"/>
        <ellipse cx="150" cy="318" rx="50" ry="16" fill="#3a2a28" stroke="${ink}"/>
        <circle cx="150" cy="300" r="8" fill="none" stroke="${gold}"/>
      `;
    },
    empress() {
      return `
        <path d="M36 330c42-46 84-22 114-54 30 32 72 8 114 54v48H36z" fill="#7d9a62" stroke="${ink}"/>
        ${lady(150, 214, rose, "#5a2430")}
        <circle cx="150" cy="154" r="5" fill="${gold}"/>
        ${roses(78, 248, 1.25)}${roses(222, 244, 1.15)}${roses(150, 312, 1)}
      `;
    },
    emperor() {
      return `
        <rect x="86" y="248" width="128" height="92" fill="#6b4a2a" stroke="${ink}"/>
        <rect x="104" y="226" width="92" height="24" fill="${wine}" stroke="${ink}"/>
        ${gent(150, 196, navy, "crown")}
        <path d="M70 340h160" stroke="${ink}" stroke-width="2"/>
        <path d="M96 340v28M204 340v28" stroke="${ink}" stroke-width="3"/>
      `;
    },
    hierophant() {
      return `
        <path d="M64 348 L150 86 L236 348 Z" fill="${paper}" stroke="${ink}" stroke-width="1.2"/>
        <rect x="132" y="148" width="36" height="64" fill="${navy}"/>
        <path d="M150 148v64M132 172h36" stroke="${gold}" stroke-width="2"/>
        ${gent(150, 250, wine, "none")}
        <path d="M132 198h36l-6-16h-24z" fill="${gold}" stroke="${ink}"/>
        <circle cx="108" cy="328" r="9" fill="${skin}" stroke="${ink}"/>
        <circle cx="192" cy="328" r="9" fill="${skin}" stroke="${ink}"/>
      `;
    },
    lovers() {
      return `
        <circle cx="150" cy="104" r="26" fill="#f0d48a" stroke="${gold}"/>
        <path d="M150 132c-16 10-16 26 0 38 16-12 16-28 0-38z" fill="${rose}"/>
        ${gent(112, 230, navy, "top")}
        ${lady(188, 230, rose, "#5a2430")}
        <path d="M128 250c14 12 30 12 44 0" fill="none" stroke="${gold}" stroke-width="1.6"/>
        ${roses(68, 300, 1.15)}${roses(232, 300, 1.15)}
      `;
    },
    chariot() {
      return `
        <circle cx="92" cy="318" r="26" fill="none" stroke="${ink}" stroke-width="3"/>
        <circle cx="208" cy="318" r="26" fill="none" stroke="${ink}" stroke-width="3"/>
        <circle cx="92" cy="318" r="6" fill="${gold}"/>
        <circle cx="208" cy="318" r="6" fill="${gold}"/>
        <path d="M64 268h172l-18-46H82z" fill="${navy}" stroke="${ink}"/>
        <rect x="108" y="232" width="84" height="36" fill="${wine}" stroke="${ink}"/>
        ${gent(150, 196, navy, "top")}
        <path d="M64 268c-18 10-26 26-16 42M236 268c18 10 26 26 16 42" fill="none" stroke="${ink}" stroke-width="1.6"/>
      `;
    },
    strength() {
      return `
        <ellipse cx="196" cy="268" rx="48" ry="40" fill="#d8b15a" stroke="${ink}" stroke-width="1.3"/>
        <circle cx="214" cy="252" r="4" fill="${ink}"/>
        <path d="M222 274c8 4 10 12 3 16" fill="none" stroke="${ink}"/>
        <path d="M168 292c18-6 36 0 52 14" fill="none" stroke="${ink}" stroke-width="2"/>
        ${lady(112, 214, rose, "#5a2430")}
        <path d="M132 236c28 10 46 22 58 40" fill="none" stroke="${ink}" stroke-width="1.8"/>
        <path d="M96 168c-12-16 10-30 24-18" fill="none" stroke="${gold}" stroke-width="1.5"/>
        ${roses(68, 300, 1)}${roses(240, 330, 0.9)}
      `;
    },
    hermit() {
      return `
        <path d="M34 360 L150 112 L266 360 Z" fill="${stone}" stroke="${ink}"/>
        ${gent(142, 230, "#5a4634", "none")}
        <path d="M126 186c4-18 32-18 36 0v8H126z" fill="#5a4634"/>
        <path d="M168 236h30" stroke="${ink}" stroke-width="2"/>
        <rect x="192" y="218" width="18" height="24" fill="${gold}" stroke="${ink}"/>
        <circle cx="201" cy="212" r="10" fill="#f6e2a0"/>
        <path d="M70 348h160" stroke="${ink}"/>
      `;
    },
    wheel() {
      return `
        <circle cx="150" cy="230" r="80" fill="none" stroke="${ink}" stroke-width="3"/>
        <circle cx="150" cy="230" r="58" fill="none" stroke="${gold}" stroke-width="1.5"/>
        <circle cx="150" cy="230" r="18" fill="${wine}" stroke="${ink}"/>
        <path d="M150 150v160M70 230h160M94 174l112 112M206 174L94 286" stroke="${ink}" stroke-width="1.4"/>
        <circle cx="150" cy="150" r="8" fill="${gold}"/>
        <circle cx="150" cy="310" r="8" fill="${navy}"/>
        <circle cx="70" cy="230" r="8" fill="${rose}"/>
        <circle cx="230" cy="230" r="8" fill="${moss}"/>
        <text x="150" y="235" text-anchor="middle" font-size="11" fill="${cream}" font-family="Cinzel, serif">VR</text>
      `;
    },
    justice() {
      return `
        <rect x="68" y="338" width="164" height="14" fill="#6b4a2a"/>
        ${gent(150, 214, navy, "none")}
        <path d="M132 162h36l-4-12h-28z" fill="${navy}"/>
        <path d="M150 118v-22" stroke="${gold}" stroke-width="2"/>
        <path d="M92 168h116" stroke="${ink}" stroke-width="2"/>
        <path d="M92 168v26M208 168v26" stroke="${ink}"/>
        <path d="M76 194h32l-8 16H84zM192 194h32l-8 16h-16z" fill="${gold}" stroke="${ink}"/>
        <path d="M176 150l30-38" stroke="${ink}" stroke-width="2"/>
        <path d="M198 106l16 8-10 10z" fill="${cream}" stroke="${ink}"/>
      `;
    },
    hanged() {
      return `
        <path d="M64 92h172" stroke="${ink}" stroke-width="5"/>
        <path d="M150 92v36" stroke="${ink}" stroke-width="2"/>
        <g transform="translate(150 250) rotate(180)">
          ${gent(0, 0, navy, "none")}
        </g>
        <circle cx="150" cy="292" r="20" fill="none" stroke="${gold}" stroke-width="1.4"/>
        <path d="M86 348c32-18 96-18 128 0" fill="none" stroke="${moss}"/>
      `;
    },
    death() {
      return `
        <path d="M54 348c42-54 150-54 192 0" fill="${stone}" stroke="${ink}"/>
        <rect x="124" y="148" width="52" height="78" fill="#2a2420" stroke="${ink}"/>
        <circle cx="150" cy="176" r="14" fill="${cream}" stroke="${ink}"/>
        <circle cx="144" cy="174" r="2.2" fill="${ink}"/>
        <circle cx="156" cy="174" r="2.2" fill="${ink}"/>
        <path d="M142 186h16" stroke="${ink}"/>
        <path d="M150 226v52M126 248h48" stroke="${ink}" stroke-width="2"/>
        <path d="M150 278l-18 42M150 278l20 42" stroke="${ink}" stroke-width="2"/>
        <path d="M178 210h42M220 196v42M208 196h24" stroke="${ink}" stroke-width="2"/>
        ${roses(82, 312, 1.1)}${roses(218, 316, 1)}
      `;
    },
    temperance() {
      return `
        ${lady(150, 214, paper, gold)}
        <path d="M92 268c12-20 24-12 26 4v22H92z" fill="${navy}" stroke="${ink}"/>
        <path d="M182 264c12-20 24-12 26 4v22h-26z" fill="${wine}" stroke="${ink}"/>
        <path d="M118 276c20 16 44 16 64 0" fill="none" stroke="${gold}" stroke-width="1.6"/>
        <path d="M64 338h172" stroke="${ink}"/>
        <path d="M86 338c12-42 32-52 42-18M214 338c-12-42-32-52-42-18" fill="#7d9a62" stroke="${ink}"/>
      `;
    },
    devil() {
      return `
        <path d="M108 118l22 30 20-30 20 30 22-30" fill="${wine}" stroke="${ink}"/>
        <circle cx="150" cy="172" r="24" fill="#4a3028" stroke="${ink}"/>
        <circle cx="141" cy="168" r="3.2" fill="${gold}"/>
        <circle cx="159" cy="168" r="3.2" fill="${gold}"/>
        <path d="M138 184c10 8 14 8 24 0" fill="none" stroke="${gold}"/>
        <path d="M150 196v54M118 220h64" stroke="${ink}" stroke-width="2"/>
        <circle cx="104" cy="312" r="11" fill="${skin}" stroke="${ink}"/>
        <circle cx="196" cy="312" r="11" fill="${skin}" stroke="${ink}"/>
        <path d="M104 323v28M196 323v28" stroke="${ink}" stroke-width="2"/>
        <path d="M116 268h68" stroke="${gold}" stroke-width="1.5"/>
        <circle cx="150" cy="268" r="5" fill="${gold}"/>
      `;
    },
    tower() {
      return `
        <path d="M116 348V148h68v200z" fill="${stone}" stroke="${ink}" stroke-width="1.3"/>
        <path d="M108 148h84l-10-24H118z" fill="${wine}" stroke="${ink}"/>
        <rect x="136" y="178" width="28" height="34" fill="${navy}"/>
        <rect x="136" y="232" width="28" height="34" fill="${navy}"/>
        <path d="M150 86l18 28h-36z" fill="${gold}"/>
        <path d="M170 114l42-32M130 114L88 82" stroke="${gold}" stroke-width="2"/>
        <circle cx="92" cy="258" r="8" fill="${skin}" stroke="${ink}"/>
        <circle cx="214" cy="276" r="8" fill="${skin}" stroke="${ink}"/>
        <path d="M92 266l-16 42M214 284l18 36" stroke="${ink}" stroke-width="2"/>
      `;
    },
    star() {
      return `
        <polygon points="150,82 159,110 188,110 165,128 174,156 150,138 126,156 135,128 112,110 141,110" fill="${gold}" stroke="${ink}"/>
        <circle cx="92" cy="118" r="3" fill="${gold}"/>
        <circle cx="214" cy="104" r="2.5" fill="${gold}"/>
        <circle cx="196" cy="148" r="2" fill="${gold}"/>
        ${lady(150, 230, paper, gold)}
        <path d="M112 286c-10 18 6 28 16 16M188 286c10 18-6 28-16 16" fill="${navy}" stroke="${ink}"/>
        <path d="M54 348c42-26 150-26 192 0" fill="#7fa0b8" stroke="${ink}"/>
      `;
    },
    moon() {
      return `
        <path d="M176 92c-30 10-42 44-28 72 24-10 42-34 28-72z" fill="${paper}" stroke="${ink}"/>
        <circle cx="168" cy="118" r="16" fill="#efe2c4"/>
        <rect x="78" y="214" width="36" height="110" fill="${stone}" stroke="${ink}"/>
        <rect x="186" y="214" width="36" height="110" fill="${stone}" stroke="${ink}"/>
        <path d="M78 214l18-22 18 22M186 214l18-22 18 22" fill="${wine}" stroke="${ink}"/>
        <path d="M114 324c20-40 52-40 72 0" fill="#8aa0b4" stroke="${ink}"/>
        <path d="M54 348h192" stroke="${ink}"/>
        <circle cx="108" cy="176" r="2" fill="${gold}"/>
        <circle cx="214" cy="168" r="2" fill="${gold}"/>
        <path d="M96 348c8-28 20-28 28 0M176 348c8-28 20-28 28 0" fill="${moss}" stroke="${ink}"/>
      `;
    },
    sun() {
      return `
        <circle cx="150" cy="124" r="34" fill="#f0d48a" stroke="${ink}"/>
        <g stroke="${gold}" stroke-width="2">
          <path d="M150 74v-16M150 174v16M100 124H84M200 124h16M114 88l-12-12M186 88l12-12M114 160l-12 12M186 160l12 12"/>
        </g>
        ${lady(116, 236, rose, "#5a2430")}
        ${gent(186, 236, navy, "top")}
        <path d="M54 348c42-32 150-32 192 0" fill="#7d9a62" stroke="${ink}"/>
        ${roses(74, 312, 1.05)}${roses(226, 312, 1.05)}
      `;
    },
    judgement() {
      return `
        <path d="M150 82l16 28h-32z" fill="${gold}" stroke="${ink}"/>
        <path d="M150 110v28" stroke="${gold}" stroke-width="2"/>
        <path d="M116 146c22-16 46-16 68 0" fill="none" stroke="${gold}" stroke-width="2"/>
        ${gent(150, 214, paper, "none")}
        <rect x="82" y="308" width="42" height="40" fill="${stone}" stroke="${ink}"/>
        <rect x="176" y="308" width="42" height="40" fill="${stone}" stroke="${ink}"/>
        <circle cx="103" cy="298" r="9" fill="${skin}" stroke="${ink}"/>
        <circle cx="197" cy="298" r="9" fill="${skin}" stroke="${ink}"/>
      `;
    },
    world() {
      return `
        <ellipse cx="150" cy="224" rx="80" ry="98" fill="none" stroke="${moss}" stroke-width="9"/>
        <ellipse cx="150" cy="224" rx="80" ry="98" fill="none" stroke="${gold}" stroke-width="1.6"/>
        ${roses(150, 120, 1.1)}${roses(150, 328, 1.1)}${roses(66, 224, 1)}${roses(234, 224, 1)}
        ${lady(150, 230, rose, gold)}
        <path d="M118 250h-18M182 250h18" stroke="${gold}" stroke-width="2"/>
      `;
    },
  };

  function suitGlyph(suit, x, y, s = 1) {
    const g = {
      wands: `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 18V-18" stroke="${ink}" stroke-width="2.4"/><path d="M0-18c9 5 9 13 0 16-9-3-9-11 0-16z" fill="${wine}" stroke="${ink}"/><path d="M-7 5h14" stroke="${gold}" stroke-width="1.4"/></g>`,
      cups: `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9-10h18l-3.5 16h-11z" fill="${navy}" stroke="${ink}"/><path d="M0 6v9M-7 15h14" stroke="${ink}" stroke-width="1.6"/><path d="M-9-10c0-7 18-7 18 0" fill="none" stroke="${gold}"/></g>`,
      swords: `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-18 L4.5 8 H-4.5 Z" fill="#d9d3c4" stroke="${ink}"/><path d="M-9 8h18" stroke="${gold}" stroke-width="2.2"/><path d="M0 8v11" stroke="${ink}" stroke-width="2"/></g>`,
      pentacles: `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="0" r="12" fill="${gold}" stroke="${ink}"/><circle cx="0" cy="0" r="7.5" fill="none" stroke="${wine}"/><text x="0" y="3.5" text-anchor="middle" font-size="8" font-family="Cinzel, serif" fill="${wine}">V</text></g>`,
    };
    return g[suit];
  }

  function pipLayout(n) {
    const layouts = {
      1: [[150, 230]],
      2: [[150, 168], [150, 292]],
      3: [[150, 158], [150, 230], [150, 302]],
      4: [[112, 168], [188, 168], [112, 292], [188, 292]],
      5: [[112, 168], [188, 168], [150, 230], [112, 292], [188, 292]],
      6: [[112, 158], [188, 158], [112, 230], [188, 230], [112, 302], [188, 302]],
      7: [[112, 150], [188, 150], [150, 186], [112, 230], [188, 230], [112, 310], [188, 310]],
      8: [[112, 148], [188, 148], [112, 202], [188, 202], [112, 256], [188, 256], [112, 310], [188, 310]],
      9: [[112, 146], [188, 146], [112, 198], [188, 198], [150, 230], [112, 262], [188, 262], [112, 314], [188, 314]],
      10: [[112, 142], [188, 142], [112, 188], [188, 188], [150, 210], [112, 234], [188, 234], [150, 256], [112, 302], [188, 302]],
    };
    return layouts[n] || layouts[1];
  }

  function courtFigure(card) {
    const suitColor = {
      wands: rose,
      cups: navy,
      swords: moss,
      pentacles: "#7a5a1e",
    }[card.suit];
    const figure =
      card.rank === "queen" || card.rank === "page"
        ? lady(150, 214, suitColor, card.rank === "queen" ? "#5a2430" : wine)
        : gent(150, 214, suitColor, card.rank === "king" ? "crown" : "top");
    return `
      <ellipse cx="150" cy="168" rx="62" ry="78" fill="${paper}" stroke="${gold}" stroke-width="1.4"/>
      ${figure}
      ${suitGlyph(card.suit, 150, 292, 1.2)}
      ${
        card.rank === "knight"
          ? `<path d="M88 338c22-26 102-26 124 0" fill="${stone}" stroke="${ink}"/><circle cx="116" cy="346" r="11" fill="none" stroke="${ink}" stroke-width="2"/><circle cx="184" cy="346" r="11" fill="none" stroke="${ink}" stroke-width="2"/>`
          : ""
      }
    `;
  }

  function minorScene(card) {
    if (card.court) return courtFigure(card);
    const pips = pipLayout(card.pip)
      .map(([x, y]) => suitGlyph(card.suit, x, y, card.pip === 1 ? 2.2 : 1.05))
      .join("");
    return `
      <rect x="68" y="118" width="164" height="236" rx="4" fill="${paper}" stroke="${ink}" stroke-width="0.8"/>
      ${pips}
      ${roses(84, 136, 0.62)}${roses(216, 336, 0.62)}
    `;
  }

  function cardBack() {
    return `
      <svg viewBox="0 0 300 480" xmlns="http://www.w3.org/2000/svg" class="card-svg" aria-hidden="true">
        <rect width="300" height="480" fill="#4a1520"/>
        <rect x="10" y="10" width="280" height="460" rx="8" fill="none" stroke="${gold}" stroke-width="2"/>
        <rect x="20" y="20" width="260" height="440" rx="5" fill="none" stroke="#e6d3a3" stroke-width="0.8"/>
        <g fill="none" stroke="${gold}" stroke-width="1" opacity="0.85">
          <path d="M40 40h40v40H40zM220 40h40v40h-40zM40 400h40v40H40zM220 400h40v40h-40z"/>
          <circle cx="150" cy="240" r="78"/>
          <circle cx="150" cy="240" r="58"/>
          <circle cx="150" cy="240" r="18"/>
          <path d="M150 162v156M72 240h156M96 186l108 108M204 186L96 294"/>
        </g>
        <text x="150" y="246" text-anchor="middle" font-family="Cinzel, serif" font-size="16" fill="${gold}" letter-spacing="3">VR</text>
        <text x="150" y="360" text-anchor="middle" font-family="Cinzel, serif" font-size="11" fill="#e6d3a3" letter-spacing="4">VICTORIAN TAROT</text>
      </svg>
    `;
  }

  function render(card) {
    const title = card.name;
    const art = card.arcana === "major" ? scenes[card.scene]() : minorScene(card);
    return `
      <svg viewBox="0 0 300 480" xmlns="http://www.w3.org/2000/svg" class="card-svg" role="img" aria-label="${card.nameVi}">
        <rect width="300" height="480" fill="${cream}"/>
        <rect x="18" y="52" width="264" height="368" fill="${paper}"/>
        ${frame()}
        ${roman(card.arcana === "major" ? card.roman : card.suitVi)}
        ${art}
        ${banner(title.toUpperCase())}
      </svg>
    `;
  }

  return { render, cardBack };
})();
