/**
 * Live GitHub data for the "GitHub activity" section.
 *
 * - Profile + latest repos come from the public GitHub REST API.
 * - The contribution graph is read from GitHub's public contributions page
 *   (the same HTML GitHub shows on your profile), so no token is required.
 *
 * Results are cached and refreshed every 6 hours (Next.js ISR), so the page stays fast
 * and GitHub's rate limits (60 requests/hour without a token) are never a problem.
 * Optional: set GITHUB_TOKEN in the environment to raise the API limit.
 *
 * Every function returns `null` on failure, and the section simply hides that part.
 */

const REVALIDATE_SECONDS = 60 * 60 * 6;

export interface GitHubRepo {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
}

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
}

export interface GitHubActivity {
  publicRepos: number | null;
  memberSince: number | null;
  repos: GitHubRepo[] | null;
  contributions: { total: number; days: ContributionDay[] } | null;
}

function apiHeaders(): HeadersInit {
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return headers;
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: apiHeaders(), next: { revalidate: REVALIDATE_SECONDS } });
    return res.ok ? ((await res.json()) as T) : null;
  } catch {
    return null;
  }
}

/** Latest-pushed public repos, skipping forks and the profile README repo. */
async function getRepos(username: string, limit: number): Promise<GitHubRepo[] | null> {
  type ApiRepo = {
    name: string;
    html_url: string;
    description: string | null;
    language: string | null;
    stargazers_count: number;
    pushed_at: string;
    fork: boolean;
  };
  const data = await fetchJson<ApiRepo[]>(
    `https://api.github.com/users/${username}/repos?sort=pushed&per_page=${limit + 5}`,
  );
  if (!data) return null;

  return data
    .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
    .slice(0, limit)
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      pushedAt: r.pushed_at,
    }));
}

/** Parses GitHub's contribution calendar HTML into a list of days with counts. */
async function getContributions(username: string): Promise<GitHubActivity["contributions"]> {
  try {
    const res = await fetch(`https://github.com/users/${username}/contributions`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const html = await res.text();

    // Each day cell: <td ... data-date="2026-11-21" id="contribution-day-component-6-51" data-level="4" ...>
    const cells = [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"\s+id="([^"]+)"\s+data-level="(\d)"/g)];
    // Each tooltip: <tool-tip for="contribution-day-component-6-51" ...>32 contributions on November 21st.</tool-tip>
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
      const n = m[2].match(/^(\d+)\s+contribution/);
      counts.set(m[1], n ? Number(n[1]) : 0);
    }

    const days: ContributionDay[] = cells
      .map(([, date, id, level]) => ({
        date,
        level: Math.min(4, Number(level)) as ContributionDay["level"],
        count: counts.get(id) ?? 0,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    if (days.length === 0) return null;
    return { total: days.reduce((sum, d) => sum + d.count, 0), days };
  } catch {
    return null;
  }
}

export async function getGitHubActivity(username: string, repoLimit = 6): Promise<GitHubActivity> {
  const [user, repos, contributions] = await Promise.all([
    fetchJson<{ public_repos: number; created_at: string }>(`https://api.github.com/users/${username}`),
    getRepos(username, repoLimit),
    getContributions(username),
  ]);

  return {
    publicRepos: user?.public_repos ?? null,
    memberSince: user ? new Date(user.created_at).getFullYear() : null,
    repos,
    contributions,
  };
}
