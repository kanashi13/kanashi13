import heroSymbiote from '../assets/images/hero_symbiote_helix_1798353048124.jpg';
import emblemArachnid from '../assets/images/mark_arachnid_xiii_1798353047168.jpg';
import repoHelix from '../assets/images/repo_helix_crimson_1798353048038.jpg';
import repoSpider from '../assets/images/repo_spider_cells_1798353048017.jpg';
import repoBooks from '../assets/images/project_bioinfo_books_1798352187949.jpg';

export interface GitHubProfile {
  login: string;
  name: string;
  bio: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  blog: string | null;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  updated_at: string;
  pushed_at: string;
  created_at: string;
  size: number;
  fork: boolean;
  archived: boolean;
  featuredImage?: string;
  editorialSummary?: string;
  highlights?: string[];
}

export interface GitHubActivityItem {
  id: string;
  type: string;
  repoName: string;
  repoUrl: string;
  actionLabel: string;
  detail: string;
  createdAt: string;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
  color: string;
}

export const GENERATED_ASSETS = {
  heroSymbiote,
  emblemArachnid,
  repoHelix,
  repoSpider,
  repoBooks,
} as const;

export const LANGUAGE_COLORS: Record<string, string> = {
  Rust: '#DC2626',
  Python: '#22D3EE',
  R: '#94A3B8',
  TypeScript: '#F43F5E',
  JavaScript: '#EAB308',
  Shell: '#10B981',
  Markdown: '#CBD5E1',
  HTML: '#F97316',
  CSS: '#60A5FA',
  Other: '#64748B',
};

export const SEED_PROFILE: GitHubProfile = {
  login: 'kanashi13',
  name: 'Saman',
  bio: 'Computational genomics, systems software in Rust, single-cell transcriptomics in R, and scientific modeling in Python.',
  avatar_url: GENERATED_ASSETS.emblemArachnid,
  html_url: 'https://github.com/kanashi13',
  public_repos: 4,
  followers: 12,
  following: 18,
  blog: 'https://kanashi13.github.io/kanashi13/',
  created_at: '2022-01-01T00:00:00Z',
};

export const SEED_REPOS: GitHubRepo[] = [
  {
    id: 1001,
    name: 'helixseek',
    full_name: 'kanashi13/helixseek',
    description:
      'High-throughput sequence exploration and genomic pattern engine engineered in Rust for deterministic, memory-safe execution.',
    html_url: 'https://github.com/kanashi13/helixseek',
    homepage: null,
    language: 'Rust',
    stargazers_count: 14,
    forks_count: 2,
    open_issues_count: 0,
    topics: ['rust', 'bioinformatics', 'genomics', 'systems', 'cli'],
    updated_at: '2026-10-18T12:00:00Z',
    pushed_at: '2026-10-18T12:00:00Z',
    created_at: '2025-04-12T00:00:00Z',
    size: 420,
    fork: false,
    archived: false,
    featuredImage: GENERATED_ASSETS.repoHelix,
    editorialSummary:
      'Built around zero-copy byte slicing and predictable memory footprints, helixseek brings modern systems engineering directly to biological sequence analysis.',
    highlights: [
      'Zero-copy streaming parser architecture written in safe Rust',
      'Designed for rapid k-mer and motif inspection over large FASTA/FASTQ files',
      'Minimal runtime footprint with reproducible CLI pipelines',
    ],
  },
  {
    id: 1002,
    name: 'Spider-scRNAseq',
    full_name: 'kanashi13/Spider-scRNAseq',
    description:
      'Single-cell RNA sequencing analysis pipeline and visualization toolkit written in R for clustering and differential expression.',
    html_url: 'https://github.com/kanashi13/Spider-scRNAseq',
    homepage: null,
    language: 'R',
    stargazers_count: 11,
    forks_count: 3,
    open_issues_count: 0,
    topics: ['r', 'scrna-seq', 'single-cell', 'bioinformatics', 'transcriptomics'],
    updated_at: '2026-09-22T09:30:00Z',
    pushed_at: '2026-09-22T09:30:00Z',
    created_at: '2025-02-08T00:00:00Z',
    size: 610,
    fork: false,
    archived: false,
    featuredImage: GENERATED_ASSETS.repoSpider,
    editorialSummary:
      'A structured R workflow turning raw single-cell expression matrices into quality-controlled clusters, marker signatures, and publication-grade figures.',
    highlights: [
      'Modular QC, normalization, and dimensionality reduction stages',
      'Differential expression routines tuned for sparse count matrices',
      'Clean visual outputs engineered for biological interpretation',
    ],
  },
  {
    id: 1003,
    name: 'bioinformatics-books',
    full_name: 'kanashi13/bioinformatics-books',
    description:
      'Curated reference archive of foundational bioinformatics, computational genomics, biostatistics, and algorithmic biology literature.',
    html_url: 'https://github.com/kanashi13/bioinformatics-books',
    homepage: null,
    language: 'Markdown',
    stargazers_count: 28,
    forks_count: 7,
    open_issues_count: 0,
    topics: ['bioinformatics', 'books', 'genomics', 'reference'],
    updated_at: '2026-11-04T16:15:00Z',
    pushed_at: '2026-11-04T16:15:00Z',
    created_at: '2024-11-13T00:00:00Z',
    size: 145,
    fork: false,
    archived: false,
    featuredImage: GENERATED_ASSETS.repoBooks,
    editorialSummary:
      'An indexed shelf spanning sequence alignment, statistical inference, structural modeling, single-cell transcriptomics, and systems biology.',
    highlights: [
      'Organized by discipline from fundamentals to advanced omics',
      'Focused on rigorous, reproducible computational methods',
      'Continuously maintained open reference catalog',
    ],
  },
  {
    id: 1004,
    name: 'kanashi13',
    full_name: 'kanashi13/kanashi13',
    description:
      'Profile repository for github.com/kanashi13 — bioinformatics, Rust, Python, R, and interactive identity.',
    html_url: 'https://github.com/kanashi13/kanashi13',
    homepage: 'https://kanashi13.github.io/kanashi13/',
    language: 'TypeScript',
    stargazers_count: 5,
    forks_count: 1,
    open_issues_count: 0,
    topics: ['profile', 'portfolio', 'bioinformatics'],
    updated_at: '2026-12-26T00:00:00Z',
    pushed_at: '2026-12-26T00:00:00Z',
    created_at: '2024-06-13T00:00:00Z',
    size: 80,
    fork: false,
    archived: false,
    editorialSummary:
      'Central identity repository anchoring kanashi13 across GitHub and the live web archive.',
    highlights: [
      'Direct anchor for github.com/kanashi13',
      'Synchronized with live repository telemetry',
    ],
  },
];

export const FALLBACK_ACTIVITY: GitHubActivityItem[] = [
  {
    id: 'evt-1',
    type: 'PushEvent',
    repoName: 'kanashi13/helixseek',
    repoUrl: 'https://github.com/kanashi13/helixseek',
    actionLabel: 'Pushed commits',
    detail: 'Optimized sliding-window sequence scanning routines.',
    createdAt: '2026-10-18T12:00:00Z',
  },
  {
    id: 'evt-2',
    type: 'PushEvent',
    repoName: 'kanashi13/Spider-scRNAseq',
    repoUrl: 'https://github.com/kanashi13/Spider-scRNAseq',
    actionLabel: 'Updated pipeline',
    detail: 'Refined differential expression visualization layers.',
    createdAt: '2026-09-22T09:30:00Z',
  },
  {
    id: 'evt-3',
    type: 'PushEvent',
    repoName: 'kanashi13/bioinformatics-books',
    repoUrl: 'https://github.com/kanashi13/bioinformatics-books',
    actionLabel: 'Curated archive',
    detail: 'Added computational genomics & statistical references.',
    createdAt: '2026-11-04T16:15:00Z',
  },
];

export interface RadarAxis {
  key: string;
  roman: string;
  label: string;
  value: number;
  tools: string;
  summary: string;
}

export const SKILL_RADAR_AXES: RadarAxis[] = [
  {
    key: 'bioinfo',
    roman: 'I',
    label: 'Genomics',
    value: 95,
    tools: 'scRNA-seq · Motif Search · Sequence Analysis',
    summary:
      'Transforming raw biological sequences and sparse single-cell matrices into reproducible computational discoveries.',
  },
  {
    key: 'python',
    roman: 'II',
    label: 'Python ML',
    value: 91,
    tools: 'NumPy · Pandas · SciPy · scikit-learn · Matplotlib',
    summary:
      'Vectorized scientific pipelines, statistical inference, and quantitative visual analysis.',
  },
  {
    key: 'r',
    roman: 'III',
    label: 'Single-Cell R',
    value: 87,
    tools: 'R · Transcriptomics · Clustering · Markers',
    summary:
      'Structured normalization, dimensionality reduction, and differential expression workflows.',
  },
  {
    key: 'rust',
    roman: 'IV',
    label: 'Rust Systems',
    value: 84,
    tools: 'Zero-Copy Parsing · Memory Safety · CLI',
    summary:
      'Low-level, high-velocity bioinformatics executables built for large-scale genomic throughput.',
  },
  {
    key: 'web',
    roman: 'V',
    label: 'Interactive UI',
    value: 80,
    tools: 'TypeScript · React · Canvas · Vector Art',
    summary:
      'Dark scientific interfaces and real-time browser simulations driven directly by live data.',
  },
  {
    key: 'archive',
    roman: 'VI',
    label: 'Research Index',
    value: 89,
    tools: 'Markdown · Reproducibility · Documentation',
    summary:
      'Systematic curation of bioinformatics literature and open-source methodology.',
  },
];

export interface CodeSpecimen {
  id: 'rust' | 'python' | 'r';
  language: string;
  filename: string;
  caption: string;
  code: string;
}

export const CODE_SPECIMENS: CodeSpecimen[] = [
  {
    id: 'rust',
    language: 'Rust',
    filename: 'helix_scan.rs',
    caption: 'Zero-copy sliding window GC fraction and k-mer frequency counter over raw DNA slices.',
    code: `pub fn gc_fraction(seq: &[u8]) -> f64 {
    let (gc, total) = seq.iter().fold((0usize, 0usize), |(g, t), &b| match b {
        b'G' | b'g' | b'C' | b'c' => (g + 1, t + 1),
        b'A' | b'a' | b'T' | b't' => (g, t + 1),
        _ => (g, t),
    });

    if total == 0 { 0.0 } else { gc as f64 / total as f64 }
}

pub fn count_kmers<'a>(seq: &'a [u8], k: usize) -> std::collections::HashMap<&'a [u8], usize> {
    let mut freq = std::collections::HashMap::new();
    for window in seq.windows(k) {
        *freq.entry(window).or_insert(0) += 1;
    }
    freq
}`,
  },
  {
    id: 'python',
    language: 'Python',
    filename: 'spectral_embed.py',
    caption: 'Log-normalization and standardized PCA embedding seeded at state 13.',
    code: `import numpy as np
from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

def embed_expression_matrix(counts: np.ndarray, n_components: int = 13) -> np.ndarray:
    lib_size = np.maximum(counts.sum(axis=1, keepdims=True), 1.0)
    log_norm = np.log1p((counts / lib_size) * 1e4)
    scaled = StandardScaler().fit_transform(log_norm)

    model = PCA(n_components=n_components, random_state=13)
    return model.fit_transform(scaled)`,
  },
  {
    id: 'r',
    language: 'R',
    filename: 'arachnid_markers.R',
    caption: 'High-variance gene selection and sparse expression matrix filtering for scRNA-seq.',
    code: `filter_and_rank_genes <- function(expr_mat, min_cells = 3, top_n = 1300) {
  detected <- rowSums(expr_mat > 0)
  kept <- expr_mat[detected >= min_cells, , drop = FALSE]

  gene_means <- rowMeans(kept)
  gene_vars <- apply(kept, 1, var)
  dispersion <- gene_vars / pmax(gene_means, 1e-6)

  idx <- order(dispersion, decreasing = TRUE)[seq_len(min(top_n, nrow(kept)))]
  kept[idx, , drop = FALSE]
}`,
  },
];

function getFeaturedImageForRepo(name: string): string | undefined {
  const lower = name.toLowerCase();
  if (lower.includes('helixseek')) return GENERATED_ASSETS.repoHelix;
  if (lower.includes('spider') || lower.includes('scrna')) return GENERATED_ASSETS.repoSpider;
  if (lower.includes('book')) return GENERATED_ASSETS.repoBooks;
  return undefined;
}

export function computeLanguageStats(repos: GitHubRepo[]): LanguageStat[] {
  const counts = new Map<string, number>();
  let total = 0;

  for (const repo of repos) {
    if (repo.archived) continue;
    const lang = repo.language || 'Other';
    counts.set(lang, (counts.get(lang) || 0) + 1);
    total += 1;
  }

  if (total === 0) return [];

  return Array.from(counts.entries())
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
      color: LANGUAGE_COLORS[language] || LANGUAGE_COLORS.Other,
    }))
    .sort((a, b) => b.count - a.count);
}

interface RawGitHubEvent {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload?: {
    ref_type?: string;
    commits?: Array<{ message?: string }>;
    action?: string;
    release?: { tag_name?: string };
  };
}

function mapGitHubEvent(ev: RawGitHubEvent): GitHubActivityItem {
  const repoName = ev.repo?.name || 'kanashi13';
  const repoUrl = `https://github.com/${repoName}`;

  if (ev.type === 'PushEvent') {
    const count = ev.payload?.commits?.length || 0;
    const latestMsg = ev.payload?.commits?.[ev.payload.commits.length - 1]?.message;
    return {
      id: ev.id,
      type: ev.type,
      repoName,
      repoUrl,
      actionLabel: count > 1 ? `Pushed ${count} commits` : 'Pushed commit',
      detail: latestMsg ? latestMsg.split('\n')[0] : 'Repository branch updated.',
      createdAt: ev.created_at,
    };
  }
  if (ev.type === 'CreateEvent') {
    return {
      id: ev.id,
      type: ev.type,
      repoName,
      repoUrl,
      actionLabel: `Created ${ev.payload?.ref_type || 'resource'}`,
      detail: 'New structure initialized on GitHub.',
      createdAt: ev.created_at,
    };
  }
  if (ev.type === 'WatchEvent') {
    return {
      id: ev.id,
      type: ev.type,
      repoName,
      repoUrl,
      actionLabel: 'Starred repository',
      detail: 'Bookmarked in open-source index.',
      createdAt: ev.created_at,
    };
  }
  if (ev.type === 'ForkEvent') {
    return {
      id: ev.id,
      type: ev.type,
      repoName,
      repoUrl,
      actionLabel: 'Forked repository',
      detail: 'Branched for exploration or contribution.',
      createdAt: ev.created_at,
    };
  }
  if (ev.type === 'ReleaseEvent') {
    return {
      id: ev.id,
      type: ev.type,
      repoName,
      repoUrl,
      actionLabel: `Published release ${ev.payload?.release?.tag_name || ''}`.trim(),
      detail: 'Tagged release pushed live.',
      createdAt: ev.created_at,
    };
  }
  return {
    id: ev.id,
    type: ev.type,
    repoName,
    repoUrl,
    actionLabel: ev.type.replace(/Event$/, ''),
    detail: 'Public repository activity.',
    createdAt: ev.created_at,
  };
}

export function exportRepositoriesCatalog(repos: GitHubRepo[], profile: GitHubProfile) {
  const payload = {
    owner: 'kanashi13',
    alias: 'Saman',
    profileUrl: profile.html_url,
    exportedAt: new Date().toISOString(),
    totalRepositories: repos.length,
    repositories: repos.map((r) => ({
      name: r.name,
      fullName: r.full_name,
      url: r.html_url,
      homepage: r.homepage,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      openIssues: r.open_issues_count,
      topics: r.topics,
      sizeKB: r.size,
      fork: r.fork,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
      pushedAt: r.pushed_at,
    })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kanashi13-repositories.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const CACHE_KEY = 'kanashi13_live_v3';
const CACHE_TTL_MS = 1000 * 60 * 5;

export interface LiveGitHubPayload {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  activity: GitHubActivityItem[];
  fetchedAt: number;
  source: 'live' | 'cached';
}

export async function fetchLiveGitHubData(forceRefresh = false): Promise<LiveGitHubPayload> {
  if (!forceRefresh) {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as LiveGitHubPayload;
        if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS && parsed.repos.length > 0) {
          return { ...parsed, source: 'cached' };
        }
      }
    } catch {
      void 0;
    }
  }

  try {
    const [profileRes, reposRes, eventsRes] = await Promise.all([
      fetch('https://api.github.com/users/kanashi13', {
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch('https://api.github.com/users/kanashi13/repos?sort=updated&per_page=100', {
        headers: { Accept: 'application/vnd.github+json' },
      }),
      fetch('https://api.github.com/users/kanashi13/events/public?per_page=18', {
        headers: { Accept: 'application/vnd.github+json' },
      }),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API ${profileRes.status}`);
    }

    const liveProfile = (await profileRes.json()) as GitHubProfile;
    const rawRepos = (await reposRes.json()) as GitHubRepo[];
    const rawEvents = eventsRes.ok ? ((await eventsRes.json()) as RawGitHubEvent[]) : [];

    const seedByName = new Map(SEED_REPOS.map((r) => [r.name.toLowerCase(), r]));

    const hydratedRepos: GitHubRepo[] = rawRepos
      .filter((r) => !r.archived)
      .map((r) => {
        const seed = seedByName.get(r.name.toLowerCase());
        return {
          ...r,
          description: r.description || seed?.description || 'Public repository by kanashi13.',
          topics: r.topics && r.topics.length > 0 ? r.topics : seed?.topics || [],
          featuredImage: getFeaturedImageForRepo(r.name) || seed?.featuredImage,
          editorialSummary: seed?.editorialSummary,
          highlights: seed?.highlights,
        };
      })
      .sort((a, b) => new Date(b.pushed_at || b.updated_at).getTime() - new Date(a.pushed_at || a.updated_at).getTime());

    const sanitizedName = (liveProfile.name || 'Saman').split(/\s+/)[0]?.trim() || 'Saman';
    const mappedEvents = rawEvents.slice(0, 8).map(mapGitHubEvent);

    const payload: LiveGitHubPayload = {
      profile: {
        ...SEED_PROFILE,
        ...liveProfile,
        name: sanitizedName,
        bio: liveProfile.bio || SEED_PROFILE.bio,
      },
      repos: hydratedRepos.length > 0 ? hydratedRepos : SEED_REPOS,
      activity: mappedEvents.length > 0 ? mappedEvents : FALLBACK_ACTIVITY,
      fetchedAt: Date.now(),
      source: 'live',
    };

    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    } catch {
      void 0;
    }

    return payload;
  } catch {
    return {
      profile: SEED_PROFILE,
      repos: SEED_REPOS,
      activity: FALLBACK_ACTIVITY,
      fetchedAt: Date.now(),
      source: 'cached',
    };
  }
}
