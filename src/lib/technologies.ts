// Canonical technology dictionary: the single source of truth for the exact
// display name, brand colour, and Extended-Toolkit family of every technology
// referenced by the projects. `ProjectData.technologies` is typed on the keys
// of `TECHNOLOGIES`, so a mistyped or non-canonical name is a compile error.
//
// `family` is the curation switch of the About page inventory: a technology
// used by at least one project is shown under its family, `other` is a visible
// catch-all, and `null` hides it on purpose (single-use or overly specific
// libraries). Brand colours are only used by the About page skill bars and tags.
// Sources: Simple Icons 15.22.0 unless noted; a brand that only exists in
// white or black gets a variant readable on the paper background.

export type TechFamily = 'languages' | 'frameworks' | 'dataAnalysis' | 'tools' | 'other'

interface TechEntry {
  color: string
  family: TechFamily | null
}

const DEFAULT_TECH_COLOR = '#6b7280'
const D = DEFAULT_TECH_COLOR

const TECHNOLOGIES = {
  // Languages & runtimes
  Python: { color: '#ffdd54', family: 'languages' },
  'C++': { color: '#00599c', family: 'languages' },
  TypeScript: { color: '#007accde', family: 'languages' },
  JavaScript: { color: '#f7df1e', family: 'languages' },
  Bash: { color: '#4eaa25', family: 'languages' },
  'C#': { color: '#927be5', family: 'languages' }, // dotnet/brand csharp-72.svg, light stop
  Kotlin: { color: '#7f52ff', family: 'languages' },
  '.NET': { color: '#512bd4', family: 'frameworks' },
  Arduino: { color: '#00979d', family: 'languages' },

  // Web frameworks & libraries
  React: { color: '#61dafb', family: null },
  'Next.js': { color: '#111017', family: 'frameworks' }, // brand black, printed in the hero night
  Astro: { color: D, family: null },
  'Tailwind CSS': { color: '#38b2ac', family: null },
  'Framer Motion': { color: '#bb4b96', family: null },
  WebGL: { color: D, family: null },
  GSAP: { color: '#0ae348', family: null },
  Vite: { color: '#646cff', family: 'frameworks' },
  FastAPI: { color: '#009688', family: 'frameworks' },
  Hono: { color: D, family: null },
  'Jetpack Compose': { color: D, family: null },

  // Scientific computing & high-energy physics
  ROOT: { color: '#1ed3e4', family: 'dataAnalysis' },
  NumPy: { color: '#013243', family: 'dataAnalysis' },
  Pandas: { color: '#150458', family: 'dataAnalysis' },
  Matplotlib: { color: '#11557c', family: 'dataAnalysis' }, // matplotlib doc/_static/logo2.svg
  SciPy: { color: '#8caae6', family: 'dataAnalysis' },
  numba: { color: D, family: null },
  SymPy: { color: D, family: null },
  cryptography: { color: D, family: null },
  'scikit-learn': { color: '#f7931e', family: 'dataAnalysis' },
  TensorFlow: { color: D, family: 'dataAnalysis' },
  PyTorch: { color: '#ee4c2c', family: null },
  Qiskit: { color: D, family: null },
  Cirq: { color: '#ff8209', family: null },
  MadGraph5: { color: '#eeaa89', family: null },
  Pythia8: { color: '#eba047', family: null },
  Rivet: { color: D, family: null },
  pvlib: { color: D, family: null },
  thermofeel: { color: D, family: null },
  gpxpy: { color: D, family: null },
  Meteostat: { color: D, family: null },

  // Geospatial & data visualisation
  NetworkX: { color: D, family: null },
  Rasterio: { color: '#5cae58', family: 'dataAnalysis' }, // no brand of its own: GDAL, which it wraps
  GDAL: { color: D, family: null },
  GeoPandas: { color: '#139c5a', family: 'dataAnalysis' },
  OSMnx: { color: D, family: null },
  'MapLibre GL JS': { color: D, family: null },
  MapLibre: { color: D, family: null },
  Recharts: { color: D, family: null },
  'Terra Draw': { color: D, family: null },
  Valhalla: { color: D, family: null },

  // Tooling, infrastructure & services
  Git: { color: '#f05033', family: 'tools' },
  Docker: { color: '#0db7ed', family: 'tools' },
  Linux: { color: '#fcc624', family: 'tools' },
  LaTeX: { color: '#008080', family: 'tools' },
  Jupyter: { color: '#f37626', family: 'tools' },
  'VS Code': { color: '#007acc', family: 'tools' },
  LabVIEW: { color: '#ffdb00', family: null },
  Proxmox: { color: '#e57000', family: 'tools' },
  TrueNAS: { color: '#0095d5', family: null },
  'GitHub Actions': { color: '#2088ff', family: 'tools' },
  'semantic-release': { color: D, family: null },
  uv: { color: D, family: null },
  PySide6: { color: D, family: null },
  PyQtGraph: { color: D, family: null },
  SQLite: { color: '#003b57', family: 'tools' },
  Drizzle: { color: '#C5F74F', family: 'tools' }, // Simple Icons, source orm.drizzle.team
  NextAuth: { color: '#9C21D9', family: 'tools' }, // violet of the Auth.js logo (nextauthjs/next-auth docs/public/img/logo-sm.png), absent from Simple Icons
  Room: { color: D, family: null },
  'ML Kit': { color: D, family: null },
  'Claude API': { color: D, family: null },
  Nextcloud: { color: D, family: null },
  Jellyfin: { color: D, family: null },
  'Nginx Proxy Manager': { color: '#f15833', family: 'tools' },
  'Cloudflare Workers': { color: '#f38020', family: 'tools' },
  PostgreSQL: { color: D, family: 'tools' },
} as const satisfies Record<string, TechEntry>

export type TechName = keyof typeof TECHNOLOGIES

const DICT = TECHNOLOGIES as Record<string, TechEntry>

export function getTechColor(tech: string): string {
  return DICT[tech]?.color ?? DEFAULT_TECH_COLOR
}

// Family labels are translated (`about.stack.families.<id>`).
const FAMILY_META: Record<TechFamily, { color: string }> = {
  languages: { color: '#3178c6' },
  // riso pink: the React cyan broke the Two Inks Rule (P14-D20)
  frameworks: { color: '#ff48b0' },
  dataAnalysis: { color: '#f89939' },
  tools: { color: '#f05032' },
  other: { color: DEFAULT_TECH_COLOR },
}

// Extended Toolkit families, derived from the dictionary.
type FamilyEntry = { color: string; techs: string[] }

export const techFamilies = Object.fromEntries(
  (Object.keys(FAMILY_META) as TechFamily[]).map((id) => [
    id,
    {
      ...FAMILY_META[id],
      techs: (Object.keys(TECHNOLOGIES) as TechName[]).filter((t) => DICT[t].family === id),
    },
  ])
) as Record<TechFamily, FamilyEntry>
