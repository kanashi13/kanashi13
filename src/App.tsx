import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  GitFork,
  RefreshCw,
  Search,
  Star,
} from 'lucide-react';
import {
  CODE_SPECIMENS,
  FALLBACK_ACTIVITY,
  GENERATED_ASSETS,
  LANGUAGE_COLORS,
  SEED_PROFILE,
  SEED_REPOS,
  computeLanguageStats,
  exportRepositoriesCatalog,
  fetchLiveGitHubData,
  type GitHubActivityItem,
  type GitHubProfile,
  type GitHubRepo,
} from './data/profileData';
import { ArachnidWebCanvas } from './components/ArachnidWebCanvas';
import { SkillRadar } from './components/SkillRadar';
import { RepoModal } from './components/RepoModal';

type SortOption = 'updated' | 'stars' | 'name';

const AUTO_REFRESH_MS = 1000 * 60 * 5;

function formatRelativeTime(isoDate: string): string {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(isoDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function App() {
  const [profile, setProfile] = useState<GitHubProfile>(SEED_PROFILE);
  const [repos, setRepos] = useState<GitHubRepo[]>(SEED_REPOS);
  const [activity, setActivity] = useState<GitHubActivityItem[]>(FALLBACK_ACTIVITY);
  const [lastSyncedAt, setLastSyncedAt] = useState<number>(Date.now());
  const [isSyncing, setIsSyncing] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLang, setSelectedLang] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('updated');
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const [activeSpecimen, setActiveSpecimen] = useState<'rust' | 'python' | 'r'>('rust');
  const [copiedCode, setCopiedCode] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const syncLive = useCallback(async (force = false) => {
    setIsSyncing(true);
    const payload = await fetchLiveGitHubData(force);
    setProfile(payload.profile);
    setRepos(payload.repos);
    setActivity(payload.activity);
    setLastSyncedAt(payload.fetchedAt);
    setIsSyncing(false);
  }, []);

  useEffect(() => {
    syncLive(false);
    const interval = window.setInterval(() => {
      syncLive(true);
    }, AUTO_REFRESH_MS);
    return () => window.clearInterval(interval);
  }, [syncLive]);

  const languageStats = useMemo(() => computeLanguageStats(repos), [repos]);

  const languageFilters = useMemo(() => {
    const names = languageStats.map((l) => l.language);
    return ['All', ...names.slice(0, 5)];
  }, [languageStats]);

  const totalStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos]
  );

  const totalForks = useMemo(
    () => repos.reduce((sum, r) => sum + (r.forks_count || 0), 0),
    [repos]
  );

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repos
      .filter((r) => {
        if (selectedLang !== 'All' && (r.language || 'Other') !== selectedLang) return false;
        if (!q) return true;
        return (
          r.name.toLowerCase().includes(q) ||
          (r.description || '').toLowerCase().includes(q) ||
          r.topics.some((t) => t.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return (
          new Date(b.pushed_at || b.updated_at).getTime() -
          new Date(a.pushed_at || a.updated_at).getTime()
        );
      });
  }, [repos, searchQuery, selectedLang, sortBy]);

  const specimen =
    CODE_SPECIMENS.find((s) => s.id === activeSpecimen) || CODE_SPECIMENS[0];

  const handleCopySpecimen = async () => {
    try {
      await navigator.clipboard.writeText(specimen.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      void 0;
    }
  };

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  const syncedTimeLabel = new Date(lastSyncedAt).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="min-h-screen bg-[#050507] bg-silk-grid text-[#EAE8E3]">
      <header className="sticky top-0 z-40 border-b border-red-950/50 bg-[#050507]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
          <a
            href="#overview"
            className="font-gothic text-xl font-bold tracking-wider text-[#EAE8E3] whitespace-nowrap shrink-0"
          >
            kanashi<span className="text-red-500">13</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400">
            <a
              href="#overview"
              className="transition-colors hover:text-[#EAE8E3] whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#archive"
              className="transition-colors hover:text-[#EAE8E3] whitespace-nowrap shrink-0"
            >
              Archive
            </a>
            <a
              href="#signals"
              className="transition-colors hover:text-[#EAE8E3] whitespace-nowrap shrink-0"
            >
              Signals
            </a>
            <a
              href="#spectrum"
              className="transition-colors hover:text-[#EAE8E3] whitespace-nowrap shrink-0"
            >
              Spectrum
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => exportRepositoriesCatalog(repos, profile)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-4 py-2 text-xs font-semibold text-[#F8F7F4] transition-colors hover:bg-[#B91C1C] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Export Repos
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="overview" className="mx-auto max-w-7xl px-6 pt-10 pb-12 lg:px-10 lg:pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-red-900/45 bg-[#09090D]">
                      {!failedImages['emblem'] ? (
                        <img
                          src={GENERATED_ASSETS.emblemArachnid}
                          alt="kanashi13 titanium spider and DNA emblem"
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed('emblem')}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-gothic text-sm font-bold text-red-500">
                          XIII
                        </div>
                      )}
                    </div>
                    <div className="text-xs text-slate-400">
                      <div className="font-medium text-[#EAE8E3]">
                        Saman <span aria-hidden="true">·</span> kanashi
                      </div>
                      <div className="mt-0.5 font-mono text-slate-400">
                        Bioinformatics <span aria-hidden="true">·</span> Systems Engineering
                      </div>
                    </div>
                  </div>

                  <div className="flex h-12 w-16 shrink-0 flex-col items-center justify-center rounded-xl border border-red-800/50 bg-red-950/25">
                    <span className="font-gothic text-lg font-bold leading-none text-red-400 tracking-wider">
                      XIII
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] leading-none text-slate-400 tabular-nums">
                      13
                    </span>
                  </div>
                </div>

                <h1 className="mt-9 font-gothic text-[clamp(2.35rem,4.4vw,3.9rem)] font-bold leading-[1.09] tracking-[0.01em] text-[#EAE8E3]">
                  Silent code woven in silk, science, and dark geometry.
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
                  {profile.bio} Every repository, language ratio, and public signal displayed
                  here synchronizes directly with{' '}
                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-red-400 underline decoration-red-900 underline-offset-4 transition-colors hover:text-red-300"
                  >
                    github.com/kanashi13
                  </a>
                  .
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-3 text-sm font-semibold text-[#F8F7F4] transition-colors hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
                  >
                    Visit GitHub
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#archive"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200/15 bg-[#09090D]/60 px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-red-500/45 hover:text-white whitespace-nowrap shrink-0"
                  >
                    Browse Archive
                  </a>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/10 pt-5 text-xs text-slate-400">
                <span className="font-mono">
                  <span className="text-red-400">13</span> · Rust · Python · R · TypeScript
                </span>
                <button
                  type="button"
                  onClick={() => syncLive(true)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition-colors hover:text-red-300 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin text-red-400' : ''}`} />
                  Synced {syncedTimeLabel}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArachnidWebCanvas />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 border-y border-red-950/55 py-7 md:grid-cols-4">
            <div>
              <div className="font-gothic text-3xl font-semibold text-[#EAE8E3] tabular-nums">
                {profile.public_repos}
              </div>
              <div className="mt-1 text-xs text-slate-400">Public Repositories</div>
            </div>
            <div>
              <div className="font-gothic text-3xl font-semibold text-[#EAE8E3] tabular-nums">
                {totalStars}
              </div>
              <div className="mt-1 text-xs text-slate-400">Total Stars</div>
            </div>
            <div>
              <div className="font-gothic text-3xl font-semibold text-[#EAE8E3] tabular-nums">
                {totalForks}
              </div>
              <div className="mt-1 text-xs text-slate-400">Total Forks</div>
            </div>
            <div>
              <div className="font-gothic text-3xl font-semibold text-[#EAE8E3] tabular-nums">
                {languageStats.length}
              </div>
              <div className="mt-1 text-xs text-slate-400">Active Languages</div>
            </div>
          </div>
        </section>

        <div className="overflow-hidden border-b border-slate-200/8 py-4 font-mono text-xs tracking-widest text-slate-500">
          <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i} className="inline-flex items-center gap-10">
                <span className="text-red-500/80">XIII</span>
                <span>kanashi13</span>
                <span aria-hidden="true">·</span>
                <span>computational genomics</span>
                <span aria-hidden="true">·</span>
                <span>arachnid neural systems</span>
                <span aria-hidden="true">·</span>
                <span>rust &amp; zero-copy parsing</span>
                <span aria-hidden="true">·</span>
                <span>single-cell transcriptomics</span>
                <span aria-hidden="true">·</span>
              </span>
            ))}
          </div>
        </div>

        <section id="archive" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-xs text-red-400">I. Live Repository Index</span>
              <h2 className="mt-2 font-gothic text-3xl font-semibold tracking-tight text-[#EAE8E3]">
                Open-Source Archive
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search repositories..."
                  className="w-52 rounded-lg border border-slate-200/12 bg-[#09090D] py-2 pr-3 pl-9 text-xs text-[#EAE8E3] placeholder:text-slate-500 outline-none focus:border-red-500/50"
                />
              </div>

              <select
                aria-label="Sort repositories"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-lg border border-slate-200/12 bg-[#09090D] px-3 py-2 text-xs text-slate-200 outline-none focus:border-red-500/50 cursor-pointer"
              >
                <option value="updated">Recently Updated</option>
                <option value="stars">Most Stars</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-1 rounded-lg border border-slate-200/10 bg-[#09090D] p-1 w-fit">
            {languageFilters.map((lang) => {
              const active = selectedLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLang(lang)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#DC2626] text-[#F8F7F4]'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          {filteredRepos.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-slate-200/10 bg-[#09090D] p-12 text-center">
              <p className="text-sm text-slate-300">No repositories matched your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedLang('All');
                }}
                className="mt-4 rounded-lg border border-slate-200/20 px-4 py-2 text-xs font-medium text-slate-200 hover:border-red-500/50 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredRepos.map((repo, idx) => {
                const isLead = selectedLang === 'All' && !searchQuery && idx === 0;
                const langColor = LANGUAGE_COLORS[repo.language || ''] || '#DC2626';
                const updated = formatRelativeTime(repo.pushed_at || repo.updated_at);

                return (
                  <button
                    key={repo.id}
                    type="button"
                    onClick={() => setSelectedRepo(repo)}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200/10 bg-[#09090D] text-left transition-colors hover:border-red-700/50 cursor-pointer ${
                      isLead ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#050507] ${
                        isLead ? 'h-64 lg:h-72' : 'h-48'
                      }`}
                    >
                      {repo.featuredImage && !failedImages[repo.name] ? (
                        <img
                          src={repo.featuredImage}
                          alt={`${repo.name} specimen visual`}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(repo.name)}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col justify-between p-6 bg-gradient-to-br from-[#19080B] via-[#0A0A0E] to-[#050507]">
                          <span className="font-mono text-xs text-red-400/75">
                            {repo.full_name}
                          </span>
                          <span className="font-gothic text-2xl font-semibold text-slate-200">
                            {repo.name}
                          </span>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D]/90 via-transparent to-transparent" />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-3 font-mono text-xs text-slate-400">
                          <span>
                            <span style={{ color: langColor }}>
                              {repo.language || 'Archive'}
                            </span>{' '}
                            <span aria-hidden="true">·</span> {updated}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-400" />
                        </div>

                        <h3 className="mt-2.5 font-gothic text-xl font-semibold tracking-tight text-[#EAE8E3]">
                          {repo.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-400 line-clamp-2">
                          {repo.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center gap-4 border-t border-slate-200/8 pt-4 font-mono text-xs text-slate-400 tabular-nums">
                        <span className="inline-flex items-center gap-1.5">
                          <Star className="h-3.5 w-3.5" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <GitFork className="h-3.5 w-3.5" />
                          {repo.forks_count}
                        </span>
                        <span className="ml-auto text-slate-500 group-hover:text-red-300 transition-colors">
                          Specimen Detail
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section
          id="signals"
          className="border-y border-red-950/45 bg-[#08080B]/85 py-20"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-red-400">II. Live Breakdown</span>
                <h2 className="mt-2 font-gothic text-3xl font-semibold text-[#EAE8E3]">
                  Language Composition
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Computed automatically from every active repository under kanashi13.
                </p>

                <div className="mt-8 rounded-2xl border border-slate-200/10 bg-[#09090D] p-6 space-y-5">
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-800/70">
                    {languageStats.map((stat) => (
                      <div
                        key={stat.language}
                        style={{
                          width: `${Math.max(stat.percentage, 4)}%`,
                          backgroundColor: stat.color,
                        }}
                        title={`${stat.language}: ${stat.percentage}%`}
                      />
                    ))}
                  </div>

                  <div className="divide-y divide-slate-200/8">
                    {languageStats.map((stat) => (
                      <div
                        key={stat.language}
                        className="flex items-center justify-between py-3 text-sm"
                      >
                        <span className="flex items-center gap-2.5 text-slate-200">
                          <span
                            className="h-2 w-2 rotate-45"
                            style={{ backgroundColor: stat.color }}
                            aria-hidden="true"
                          />
                          {stat.language}
                        </span>
                        <span className="font-mono text-xs text-slate-400 tabular-nums">
                          {stat.count} {stat.count === 1 ? 'repo' : 'repos'} · {stat.percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="font-mono text-xs text-red-400">Public Stream</span>
                <h2 className="mt-2 font-gothic text-3xl font-semibold text-[#EAE8E3]">
                  Recent GitHub Signals
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Direct public commits, creations, and updates mirrored from GitHub.
                </p>

                <div className="mt-8 divide-y divide-slate-200/10 rounded-2xl border border-slate-200/10 bg-[#09090D]">
                  {activity.map((event) => (
                    <a
                      key={event.id}
                      href={event.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex flex-col justify-between gap-2 p-5 transition-colors hover:bg-red-950/15 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-medium text-[#EAE8E3]">
                            {event.actionLabel}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span className="font-mono text-xs text-red-400 truncate">
                            {event.repoName}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400 truncate">
                          {event.detail}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs text-slate-500 tabular-nums">
                        {formatRelativeTime(event.createdAt)}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="spectrum" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs text-red-400">III. Capability Matrix</span>
              <h2 className="mt-2 font-gothic text-3xl font-semibold text-[#EAE8E3]">
                Technical Spectrum
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Select any axis to inspect core scientific tools and systems architecture.
              </p>
              <div className="mt-8 rounded-2xl border border-slate-200/10 bg-[#09090D] p-6">
                <SkillRadar />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-red-400">Laboratory Code</span>
                  <h2 className="mt-2 font-gothic text-3xl font-semibold text-[#EAE8E3]">
                    Computational Patterns
                  </h2>
                </div>

                <div className="flex items-center gap-1 rounded-lg border border-slate-200/10 bg-[#09090D] p-1">
                  {CODE_SPECIMENS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSpecimen(item.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        activeSpecimen === item.id
                          ? 'bg-[#DC2626] text-[#F8F7F4]'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.language}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/10 bg-[#060609]">
                <div className="flex items-center justify-between border-b border-slate-200/10 bg-[#0B0B10] px-5 py-3">
                  <span className="font-mono text-xs text-slate-300">{specimen.filename}</span>
                  <button
                    type="button"
                    onClick={handleCopySpecimen}
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 transition-colors hover:text-red-300 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-red-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-relaxed text-slate-200">
                  <code>{specimen.code}</code>
                </pre>
                <div className="border-t border-slate-200/10 px-5 py-3.5 text-xs text-slate-400">
                  {specimen.caption}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-red-950/45 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row lg:px-10">
          <span>
            © {new Date().getFullYear()} Saman · kanashi ·{' '}
            <span className="font-gothic font-semibold text-red-500">XIII</span>
          </span>
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/kanashi13"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-red-300"
            >
              GitHub
            </a>
            <a
              href="https://github.com/kanashi13/kanashi13"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-red-300"
            >
              kanashi13
            </a>
            <a href="#overview" className="transition-colors hover:text-red-300">
              Top
            </a>
          </div>
        </div>
      </footer>

      <RepoModal repo={selectedRepo} onClose={() => setSelectedRepo(null)} />
    </div>
  );
}
