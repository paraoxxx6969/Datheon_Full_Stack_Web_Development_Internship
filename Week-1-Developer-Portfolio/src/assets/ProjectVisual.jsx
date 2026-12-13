const PALETTES = {
  navy: { bg: '#162844', accent: '#60A5FA', card: '#1E3558', line: '#3B82F6' },
  sky: { bg: '#133B5C', accent: '#38BDF8', card: '#1D527D', line: '#7DD3FC' },
  amber: { bg: '#2C221E', accent: '#F59E0B', card: '#3D2F29', line: '#FBBF24' },
  slate: { bg: '#1E2430', accent: '#94A3B8', card: '#2A3242', line: '#CBD5E1' },
};

export default function ProjectVisual({ theme = 'slate', title }) {
  const palette = PALETTES[theme] || PALETTES.slate;

  return (
    <svg
      viewBox="0 0 480 200"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${title} interface preview`}
    >
      <rect width="480" height="200" fill={palette.bg} />
      <circle cx="420" cy="30" r="85" fill={palette.accent} fillOpacity="0.12" />
      <circle cx="65" cy="180" r="70" fill={palette.line} fillOpacity="0.09" />

      {/* Browser / App Frame */}
      <rect x="34" y="24" width="412" height="152" rx="12" fill={palette.card} stroke={palette.accent} strokeOpacity="0.28" />
      <circle cx="54" cy="42" r="4" fill={palette.accent} fillOpacity="0.7" />
      <circle cx="68" cy="42" r="4" fill={palette.line} fillOpacity="0.45" />
      <circle cx="82" cy="42" r="4" fill={palette.line} fillOpacity="0.3" />
      <rect x="108" y="37" width="140" height="10" rx="5" fill={palette.bg} fillOpacity="0.7" />

      {/* Layout Wireframe Blocks */}
      <rect x="52" y="64" width="110" height="94" rx="8" fill={palette.bg} fillOpacity="0.65" />
      <rect x="64" y="78" width="70" height="8" rx="4" fill={palette.accent} fillOpacity="0.75" />
      <rect x="64" y="96" width="84" height="6" rx="3" fill={palette.line} fillOpacity="0.35" />
      <rect x="64" y="110" width="60" height="6" rx="3" fill={palette.line} fillOpacity="0.25" />
      <rect x="64" y="132" width="48" height="14" rx="4" fill={palette.accent} fillOpacity="0.35" />

      <rect x="176" y="64" width="120" height="44" rx="8" fill={palette.bg} fillOpacity="0.65" />
      <rect x="308" y="64" width="120" height="44" rx="8" fill={palette.bg} fillOpacity="0.65" />
      <rect x="176" y="116" width="252" height="42" rx="8" fill={palette.bg} fillOpacity="0.65" />

      <rect x="190" y="78" width="60" height="8" rx="4" fill={palette.accent} fillOpacity="0.7" />
      <rect x="322" y="78" width="68" height="8" rx="4" fill={palette.line} fillOpacity="0.5" />
      <rect x="190" y="132" width="170" height="8" rx="4" fill={palette.line} fillOpacity="0.4" />
    </svg>
  );
}
