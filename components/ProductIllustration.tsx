import type { Product } from "@/lib/catalog";

export default function ProductIllustration({ product, compact = false }: { product: Product; compact?: boolean }) {
  const id = product.id;
  return <div className={`product-art ${compact ? "product-art-compact" : ""}`} aria-label={`Illustration of ${product.name}`} role="img">
    <svg viewBox="0 0 240 190" aria-hidden="true">
      <ellipse cx="120" cy="164" rx="72" ry="9" fill="#d9c9ad" opacity=".38" />
      {id === "brush-set" && <g stroke="#725b46" strokeWidth="2" strokeLinecap="round"><path d="M69 139 103 47" stroke="#b58d56" strokeWidth="8"/><path d="M98 48q5-20 20-19l9 3-11 25" fill="#d9bfa0"/><path d="M96 52q-5-17-18-13l-8 5 13 22" fill="#b9a18d"/><path d="M113 54 143 130" stroke="#c49b65" strokeWidth="8"/><path d="M134 128q8 17 22 9l5-4-14-23" fill="#c8ae96"/><path d="M69 139 103 47M113 54 143 130"/></g>}
      {id === "mascara" && <g><rect x="91" y="57" width="58" height="91" rx="13" fill="#39312d"/><rect x="98" y="67" width="44" height="64" rx="8" fill="#4b403a"/><path d="M120 56V30" stroke="#9c805d" strokeWidth="7"/><path d="M112 30h16l-2-13h-12Z" fill="#c6a45b"/><path d="M109 94h22" stroke="#d9c39a" strokeWidth="2"/><text x="120" y="111" textAnchor="middle" fontSize="8" fill="#f8f1e5" letterSpacing="1">LASH</text></g>}
      {id === "liner" && <g transform="rotate(-24 120 95)"><rect x="106" y="38" width="28" height="105" rx="7" fill="#292522"/><rect x="108" y="46" width="24" height="12" rx="3" fill="#c6a45b"/><path d="M110 38 120 18l10 20Z" fill="#272321"/><path d="M113 81h14" stroke="#d9c39a" strokeWidth="2"/></g>}
      {id === "sponge" && <g><path d="M120 28c-19 0-31 23-31 55 0 42 13 67 31 67s31-25 31-67c0-32-12-55-31-55Z" fill="#dcae9f"/><path d="M106 51q14-12 28 0" fill="none" stroke="#efcbbd" strokeWidth="5" strokeLinecap="round"/><ellipse cx="120" cy="137" rx="14" ry="6" fill="#c98f82" opacity=".45"/></g>}
      {id === "gloss" && <g><rect x="99" y="61" width="42" height="87" rx="9" fill="#c98f82"/><rect x="103" y="69" width="34" height="68" rx="6" fill="#e9b9a8"/><rect x="103" y="48" width="34" height="17" rx="4" fill="#8e6b55"/><path d="M110 48V28h20v20" fill="#c6a45b"/><path d="M113 88h14" stroke="#fff1e8" strokeWidth="3" strokeLinecap="round"/></g>}
      {id === "palette" && <g><rect x="62" y="43" width="116" height="99" rx="13" fill="#80664e"/><rect x="68" y="49" width="104" height="87" rx="9" fill="#e8ddc9"/><path d="M74 55h92v18H74Z" fill="#c6a45b"/><g>{["#8e6650","#b58a69","#d3b69a","#695044","#c79b7b","#a27b5d"].map((c,i)=><circle key={i} cx={88+(i%3)*35} cy={91+Math.floor(i/3)*28} r="12" fill={c}/>)}</g></g>}
      {id === "pouch" && <g><path d="M69 75q0-12 13-12h76q13 0 13 12l-7 69q-2 12-14 12H90q-12 0-14-12Z" fill="#cdb99b" stroke="#9b805d" strokeWidth="2"/><path d="M82 75h76" stroke="#9b805d" strokeWidth="4"/><path d="M110 103q10-13 20 0-10 15-20 0Z" fill="#f6eee2"/><path d="M120 97v14" stroke="#9b805d"/></g>}
      {id === "setting" && <g><rect x="94" y="55" width="52" height="94" rx="12" fill="#d8c5a4"/><rect x="100" y="68" width="40" height="66" rx="7" fill="#f0e6d4"/><rect x="106" y="39" width="28" height="19" rx="4" fill="#b49a73"/><path d="M112 39V27h16v12" fill="#8b765c"/><path d="M112 97q8-12 16 0" fill="none" stroke="#b18c5d" strokeWidth="2"/><text x="120" y="116" textAnchor="middle" fontSize="7" fill="#8a6d48">MIST</text></g>}
    </svg>
  </div>;
}
