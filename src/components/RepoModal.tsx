import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Star, X } from 'lucide-react';
import { LANGUAGE_COLORS, type GitHubRepo } from '../data/profileData';

interface RepoModalProps {
  repo: GitHubRepo | null;
  onClose: () => void;
}

export function RepoModal({ repo, onClose }: RepoModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [repo?.id]);

  useEffect(() => {
    if (!repo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [repo, onClose]);

  if (!repo) return null;

  const langColor = LANGUAGE_COLORS[repo.language || ''] || '#DC2626';
  const formattedDate = new Date(repo.pushed_at || repo.updated_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="repo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-red-900/35 bg-[#09090D] text-[#EAE8E3]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 w-full overflow-hidden border-b border-slate-200/10 bg-[#050507]">
          {repo.featuredImage && !imgFailed ? (
            <img
              src={repo.featuredImage}
              alt={`${repo.name} visual preview`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-8 bg-gradient-to-br from-[#1A080B] via-[#09090D] to-[#050507]">
              <span className="font-mono text-xs text-red-400/80">{repo.full_name}</span>
              <span className="font-gothic text-4xl font-semibold tracking-tight text-[#EAE8E3]">
                {repo.name}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#09090D]/20 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close specimen detail"
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/20 bg-[#050507]/85 text-slate-100 transition-colors hover:border-red-500/60 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span style={{ color: langColor }}>{repo.language || 'Archive'}</span>
            <span aria-hidden="true">·</span>
            <span>Updated {formattedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star className="h-3.5 w-3.5" /> {repo.stargazers_count}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <GitFork className="h-3.5 w-3.5" /> {repo.forks_count}
            </span>
          </div>

          <h2
            id="repo-modal-title"
            className="mt-3 font-gothic text-3xl font-semibold tracking-tight text-[#EAE8E3]"
          >
            {repo.name}
          </h2>

          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {repo.editorialSummary || repo.description}
          </p>

          {repo.highlights && repo.highlights.length > 0 && (
            <div className="mt-6 border-t border-slate-200/10 pt-5">
              <h3 className="text-sm font-semibold text-slate-200">Architecture Notes</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {repo.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-red-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {repo.topics.length > 0 && (
            <p className="mt-6 font-mono text-xs text-slate-400">
              {repo.topics.join('  ·  ')}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200/10 pt-6">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-[#F8F7F4] transition-colors hover:bg-[#B91C1C] whitespace-nowrap shrink-0"
            >
              Open on GitHub
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-200/35 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
