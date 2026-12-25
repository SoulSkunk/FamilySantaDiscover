/** Cachettes du salon, toutes dans un repère 200 x 200. */
const DESSINS = {
  rideau: <><rect x="10" y="4" width="180" height="9" rx="4" fill="#7a5636" /><path d="M18 12 h84 q-4 90 0 182 h-90 q12 -90 6 -182z" fill="#c98d6b" /><path d="M182 12 h-84 q4 90 0 182 h90 q-12 -90 -6 -182z" fill="#c98d6b" /><path d="M38 14v178M66 14v178M134 14v178M162 14v178" stroke="#a96f50" strokeWidth="4" /></>,
  canape: <><rect x="12" y="50" width="176" height="90" rx="26" fill="#a87f59" /><rect x="0" y="86" width="40" height="80" rx="18" fill="#8f6946" /><rect x="160" y="86" width="40" height="80" rx="18" fill="#8f6946" /><rect x="34" y="104" width="132" height="60" rx="12" fill="#c09670" /><path d="M100 106v56" stroke="#9c754f" strokeWidth="3" /><path d="M24 164v18M176 164v18" stroke="#5a3d25" strokeWidth="9" /></>,
  panier: <><path d="M10 90q90 -44 180 0l-14 98h-152z" fill="#8a5f3b" /><path d="M10 90q90 34 180 0" stroke="#74502f" strokeWidth="9" fill="none" /><path d="M20 126q80 30 160 0M24 156q76 28 152 0" stroke="#74502f" strokeWidth="5" fill="none" /></>,
  sapin: <><path d="M90 160h20v34h-20z" fill="#6b4327" /><path d="M100 4l46 62h-24l40 50h-28l42 52H24l42 -52H38l40 -50H54z" fill="#3f6b4a" /><g fill="#d9a441"><circle cx="86" cy="60" r="7" /><circle cx="122" cy="98" r="7" /><circle cx="70" cy="140" r="7" /></g><g fill="#b3262e"><circle cx="112" cy="50" r="7" /><circle cx="80" cy="102" r="7" /><circle cx="132" cy="146" r="7" /></g></>,
  machine: <><rect x="22" y="22" width="156" height="170" rx="12" fill="#f4f1ec" /><path d="M22 58h156" stroke="#d3ccc2" strokeWidth="4" /><circle cx="50" cy="40" r="8" fill="#8fb6c8" /><rect x="110" y="33" width="52" height="14" rx="5" fill="#d3ccc2" /><circle cx="100" cy="124" r="52" fill="#c4bdb5" /><circle cx="100" cy="124" r="40" fill="#6d94a8" /><path d="M66 132q18 -14 34 0t34 0" stroke="#d6eaf2" strokeWidth="6" fill="none" /></>,
  cadeau: <><rect x="22" y="66" width="156" height="124" rx="6" fill="#3f6b4a" /><rect x="12" y="46" width="176" height="34" rx="6" fill="#4f8059" /><path d="M86 46h28v144h-28z" fill="#e8b84a" /><path d="M100 46Q52 40 62 14q24 -10 38 32Q114 4 138 14q10 26 -38 32z" fill="none" stroke="#e8b84a" strokeWidth="11" /></>,
};
export const NOMS_MEUBLES = Object.keys(DESSINS);

export default function Meuble({ id }) {
  return <svg viewBox="0 0 200 200">{DESSINS[id]}</svg>;
}
