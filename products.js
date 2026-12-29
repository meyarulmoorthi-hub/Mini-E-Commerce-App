// Product catalog stored as a plain array so it works without a server or imports.
// Each product includes a category, INR price, short description, and inline SVG art.

const PRODUCTS = [
  {
    id: "prod-01",
    name: "Studio Wireless Headphones",
    category: "Audio",
    price: 8499,
    description: "Warm, balanced sound with plush memory-foam cushions and 32-hour battery life.",
    bg: "#E9EFEA",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 66V56C40 33.9 57.9 16 80 16C102.1 16 120 33.9 120 56V66" stroke="#1F4E3D" stroke-width="8" stroke-linecap="round"/>
        <path d="M44 58V56C44 36.1 60.1 20 80 20C99.9 20 116 36.1 116 56V58" stroke="#D5E2DA" stroke-width="2" stroke-linecap="round"/>
        <rect x="30" y="60" width="22" height="36" rx="11" fill="#1F1E1B"/>
        <rect x="108" y="60" width="22" height="36" rx="11" fill="#1F1E1B"/>
        <rect x="44" y="63" width="12" height="30" rx="6" fill="#466D5E"/>
        <rect x="104" y="63" width="12" height="30" rx="6" fill="#466D5E"/>
        <circle cx="38" cy="78" r="2.5" fill="#D5E2DA"/>
        <circle cx="122" cy="78" r="2.5" fill="#D5E2DA"/>
      </svg>
    `
  },
  {
    id: "prod-02",
    name: "Pocket Bluetooth Speaker",
    category: "Audio",
    price: 3299,
    description: "Fabric-wrapped portable speaker with surprisingly rich bass for desk or travel.",
    bg: "#EFEAE2",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="32" y="34" width="96" height="58" rx="14" fill="#3B3732"/>
        <rect x="38" y="40" width="84" height="46" rx="10" fill="#595249"/>
        <circle cx="62" cy="63" r="14" fill="#2A2724"/>
        <circle cx="62" cy="63" r="8" fill="#8E8477" opacity="0.5"/>
        <circle cx="98" cy="63" r="14" fill="#2A2724"/>
        <circle cx="98" cy="63" r="8" fill="#8E8477" opacity="0.5"/>
        <rect x="64" y="29" width="32" height="5" rx="2.5" fill="#B85D3B"/>
        <circle cx="109" cy="31" r="2" fill="#1F4E3D"/>
      </svg>
    `
  },
  {
    id: "prod-03",
    name: "USB-C Studio Microphone",
    category: "Audio",
    price: 5499,
    description: "Crisp cardioid pickup for calls, voiceovers, and podcasts with a weighted stand.",
    bg: "#E9ECF0",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="64" y="22" width="32" height="48" rx="16" fill="#2D3742"/>
        <line x1="69" y1="34" x2="91" y2="34" stroke="#8C9AAA" stroke-width="2" stroke-linecap="round"/>
        <line x1="68" y1="42" x2="92" y2="42" stroke="#8C9AAA" stroke-width="2" stroke-linecap="round"/>
        <line x1="68" y1="50" x2="92" y2="50" stroke="#8C9AAA" stroke-width="2" stroke-linecap="round"/>
        <path d="M52 52C52 67.5 64.5 80 80 80C95.5 80 108 67.5 108 52" stroke="#5A6775" stroke-width="5" stroke-linecap="round"/>
        <rect x="77" y="80" width="6" height="16" fill="#5A6775"/>
        <rect x="58" y="94" width="44" height="8" rx="4" fill="#1F1E1B"/>
        <circle cx="80" cy="60" r="2.5" fill="#4BA383"/>
      </svg>
    `
  },
  {
    id: "prod-04",
    name: "Compact Mechanical Keyboard",
    category: "Workspace",
    price: 6999,
    description: "Tactile 75% wireless keyboard with matte PBT keycaps and warm white backlighting.",
    bg: "#ECECE8",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="34" width="120" height="56" rx="10" fill="#2A2926"/>
        <rect x="26" y="40" width="108" height="44" rx="6" fill="#DCD8D0"/>
        <g fill="#FAFAF8">
          <rect x="31" y="45" width="10" height="9" rx="2"/>
          <rect x="44" y="45" width="10" height="9" rx="2"/>
          <rect x="57" y="45" width="10" height="9" rx="2"/>
          <rect x="70" y="45" width="10" height="9" rx="2"/>
          <rect x="83" y="45" width="10" height="9" rx="2"/>
          <rect x="96" y="45" width="10" height="9" rx="2"/>
          <rect x="109" y="45" width="10" height="9" rx="2"/>
          <rect x="31" y="57" width="14" height="9" rx="2"/>
          <rect x="48" y="57" width="10" height="9" rx="2"/>
          <rect x="61" y="57" width="10" height="9" rx="2"/>
          <rect x="74" y="57" width="10" height="9" rx="2"/>
          <rect x="87" y="57" width="10" height="9" rx="2"/>
          <rect x="100" y="57" width="10" height="9" rx="2"/>
          <rect x="31" y="69" width="12" height="9" rx="2"/>
          <rect x="46" y="69" width="10" height="9" rx="2"/>
          <rect x="59" y="69" width="38" height="9" rx="2"/>
          <rect x="100" y="69" width="10" height="9" rx="2"/>
          <rect x="113" y="69" width="16" height="9" rx="2"/>
        </g>
        <rect x="122" y="45" width="7" height="9" rx="2" fill="#B85D3B"/>
        <rect x="113" y="57" width="16" height="9" rx="2" fill="#1F4E3D"/>
      </svg>
    `
  },
  {
    id: "prod-05",
    name: "Adjustable Desk Lamp",
    category: "Workspace",
    price: 2799,
    description: "Flicker-free LED lamp with three color temperatures and a matte steel arm.",
    bg: "#F3EEE4",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M96 42L66 78L94 94" stroke="#E5C06B" stroke-width="0" fill="#F2E2B6" opacity="0.55"/>
        <polygon points="84,42 110,42 126,96 58,96" fill="#F5E5B8" opacity="0.55"/>
        <rect x="44" y="92" width="38" height="8" rx="4" fill="#1F1E1B"/>
        <line x1="60" y1="92" x2="46" y2="56" stroke="#1F1E1B" stroke-width="6" stroke-linecap="round"/>
        <line x1="46" y1="56" x2="90" y2="30" stroke="#1F4E3D" stroke-width="6" stroke-linecap="round"/>
        <circle cx="46" cy="56" r="4" fill="#B85D3B"/>
        <path d="M78 36L104 20L116 38H84L78 36Z" fill="#1F4E3D"/>
        <rect x="85" y="38" width="28" height="4" rx="2" fill="#F4D37C"/>
      </svg>
    `
  },
  {
    id: "prod-06",
    name: "Walnut Laptop Stand",
    category: "Workspace",
    price: 2499,
    description: "Ergonomic angled riser crafted from finished walnut to lift screens to eye level.",
    bg: "#EFE7DF",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M36 90L112 90L112 50L36 82Z" fill="#8C5E3C"/>
        <path d="M36 90L112 90L112 82L36 82Z" fill="#6D472C"/>
        <rect x="42" y="54" width="76" height="5" rx="2.5" transform="rotate(-14 42 54)" fill="#2D2B28"/>
        <rect x="40" y="24" width="58" height="38" rx="4" transform="rotate(-14 40 24)" fill="#4A4641"/>
        <rect x="44" y="28" width="50" height="30" rx="2" transform="rotate(-14 44 28)" fill="#DCE4E0"/>
        <path d="M112 50L122 50L122 90L112 90Z" fill="#5D3C24"/>
      </svg>
    `
  },
  {
    id: "prod-07",
    name: "Felt Desk Mat",
    category: "Workspace",
    price: 1199,
    description: "Soft merino-blend mat that cushions wrists, dampens typing noise, and anchors gear.",
    bg: "#E9EAE7",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="34" width="120" height="56" rx="8" fill="#6C706B"/>
        <rect x="26" y="40" width="108" height="44" rx="5" fill="#7E837D" stroke="#A6ABA5" stroke-width="1.5" stroke-dasharray="4 3"/>
        <rect x="38" y="49" width="54" height="26" rx="4" fill="#F4F2ED"/>
        <rect x="102" y="49" width="16" height="24" rx="8" fill="#1F1E1B"/>
        <circle cx="110" cy="57" r="1.5" fill="#B85D3B"/>
      </svg>
    `
  },
  {
    id: "prod-08",
    name: "Everyday Canvas Tote",
    category: "Everyday",
    price: 1499,
    description: "Heavyweight cotton tote with an inner laptop sleeve and reinforced base gusset.",
    bg: "#F2EDE4",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M62 46V36C62 26.1 70.1 18 80 18C89.9 18 98 26.1 98 36V46" stroke="#1F4E3D" stroke-width="6" stroke-linecap="round"/>
        <path d="M44 44H116L110 98H50L44 44Z" fill="#D9CEBC"/>
        <path d="M44 44H116L115 54H45L44 44Z" fill="#C7BAA4"/>
        <rect x="64" y="64" width="32" height="20" rx="2" fill="#EFE7DA" stroke="#B6A891" stroke-width="1.5"/>
        <line x1="72" y1="74" x2="88" y2="74" stroke="#1F4E3D" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `
  },
  {
    id: "prod-09",
    name: "Insulated Steel Flask",
    category: "Everyday",
    price: 1299,
    description: "Double-wall 750 ml bottle that keeps water cold for 24 hours with a leakproof cap.",
    bg: "#E6EFEF",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="68" y="18" width="24" height="12" rx="3" fill="#1F1E1B"/>
        <path d="M72 30H88L96 44V94C96 98.4 92.4 102 88 102H72C67.6 102 64 98.4 64 94V44L72 30Z" fill="#2B5B5C"/>
        <rect x="64" y="44" width="10" height="58" rx="4" fill="#3D7475" opacity="0.5"/>
        <rect x="64" y="66" width="32" height="14" fill="#214647"/>
        <circle cx="80" cy="73" r="3" fill="#E6EFEF" opacity="0.7"/>
      </svg>
    `
  },
  {
    id: "prod-10",
    name: "Hardcover Dot Notebook",
    category: "Everyday",
    price: 699,
    description: "Lay-flat 120 gsm cream paper notebook with 192 dotted pages and ribbon marker.",
    bg: "#F4ECE8",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="52" y="20" width="60" height="80" rx="5" fill="#B85D3B"/>
        <rect x="48" y="20" width="12" height="80" rx="3" fill="#924428"/>
        <rect x="66" y="34" width="34" height="12" rx="2" fill="#F6EDE8"/>
        <rect x="92" y="20" width="5" height="80" fill="#1F1E1B" opacity="0.85"/>
        <path d="M74 100V108L79 104L84 108V100" fill="#1F4E3D"/>
      </svg>
    `
  },
  {
    id: "prod-11",
    name: "Leather Tech Pouch",
    category: "Everyday",
    price: 2199,
    description: "Slim zippered organizer for chargers, cables, earbuds, and SD cards on the go.",
    bg: "#EEE9E3",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="34" y="36" width="92" height="52" rx="12" fill="#6F4B35"/>
        <path d="M36 52H124" stroke="#2D2622" stroke-width="3"/>
        <rect x="98" y="48" width="12" height="8" rx="2" fill="#D9B36C"/>
        <path d="M40 72H120" stroke="#8C6248" stroke-width="1.5" stroke-dasharray="4 3"/>
        <rect x="68" y="64" width="24" height="12" rx="2" fill="#5A3C2A"/>
      </svg>
    `
  },
  {
    id: "prod-12",
    name: "Ceramic Pour-Over Mug",
    category: "Home",
    price: 899,
    description: "Wheel-thrown stoneware mug with a speckled matte glaze and comfortable ear handle.",
    bg: "#ECEEEB",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M100 48H110C118 48 122 54 122 62C122 70 118 76 110 76H100" stroke="#D2C8B8" stroke-width="7" stroke-linecap="round"/>
        <rect x="46" y="40" width="56" height="52" rx="10" fill="#E3DBD0"/>
        <rect x="46" y="76" width="56" height="16" rx="6" fill="#C9A882"/>
        <ellipse cx="74" cy="40" rx="28" ry="6" fill="#8C6B4F"/>
        <path d="M62 28C62 24 66 22 66 18" stroke="#A8A39A" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M74 26C74 22 78 20 78 16" stroke="#A8A39A" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M86 28C86 24 90 22 90 18" stroke="#A8A39A" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `
  },
  {
    id: "prod-13",
    name: "Soy Cedarwood Candle",
    category: "Home",
    price: 999,
    description: "Hand-poured amber glass candle with notes of cedar, eucalyptus, and warm bergamot.",
    bg: "#F3EDE2",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M80 20C80 20 88 30 88 36C88 40.4 84.4 44 80 44C75.6 44 72 40.4 72 36C72 30 80 20 80 20Z" fill="#E89A3C"/>
        <path d="M80 29C80 29 84 34 84 37C84 39.2 82.2 41 80 41C77.8 41 76 39.2 76 37C76 34 80 29 80 29Z" fill="#FCE29C"/>
        <rect x="78.5" y="42" width="3" height="8" rx="1.5" fill="#1F1E1B"/>
        <rect x="52" y="48" width="56" height="50" rx="8" fill="#8C5228"/>
        <rect x="52" y="48" width="12" height="50" rx="6" fill="#A86938" opacity="0.5"/>
        <rect x="60" y="64" width="40" height="22" rx="2" fill="#F6F2E9"/>
        <line x1="68" y1="72" x2="92" y2="72" stroke="#1F1E1B" stroke-width="2" stroke-linecap="round"/>
        <line x1="72" y1="78" x2="88" y2="78" stroke="#6B6860" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    `
  },
  {
    id: "prod-14",
    name: "Minimal Analog Desk Clock",
    category: "Home",
    price: 1899,
    description: "Silent-sweep desk clock with brushed aluminum bezel and high-contrast indices.",
    bg: "#E9ECEB",
    svg: `
      <svg viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="62" y1="90" x2="54" y2="100" stroke="#1F1E1B" stroke-width="5" stroke-linecap="round"/>
        <line x1="98" y1="90" x2="106" y2="100" stroke="#1F1E1B" stroke-width="5" stroke-linecap="round"/>
        <circle cx="80" cy="58" r="34" fill="#1F1E1B"/>
        <circle cx="80" cy="58" r="29" fill="#FAFAF8"/>
        <line x1="80" y1="34" x2="80" y2="39" stroke="#1F1E1B" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="80" y1="77" x2="80" y2="82" stroke="#1F1E1B" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="56" y1="58" x2="61" y2="58" stroke="#1F1E1B" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="99" y1="58" x2="104" y2="58" stroke="#1F1E1B" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="80" y1="58" x2="80" y2="41" stroke="#1F1E1B" stroke-width="3" stroke-linecap="round"/>
        <line x1="80" y1="58" x2="94" y2="52" stroke="#1F4E3D" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="80" cy="58" r="3" fill="#B85D3B"/>
      </svg>
    `
  }
];
