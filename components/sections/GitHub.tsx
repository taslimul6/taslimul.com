import { github } from "@/data/site";
import { getGitHubActivity, type ContributionDay } from "@/lib/github";
import { Container, Reveal, SectionHeader } from "@/components/ui";
import { cn } from "@/lib/cn";

/** Square colour for each contribution level (0 = none, 4 = busiest). */
const levelClass: Record<ContributionDay["level"], string> = {
  0: "bg-ink/[0.07]",
  1: "bg-volt/30",
  2: "bg-volt/55",
  3: "bg-volt/80",
  4: "bg-volt",
};

/** Dot colour next to a repo's main language. */
const languageColor: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  HTML: "#E34C26",
  CSS: "#663399",
  Python: "#3572A5",
};

/** Splits days into week columns (Sunday at the top), padding the first week. */
function toWeeks(days: ContributionDay[]): (ContributionDay | null)[][] {
  const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (ContributionDay | null)[] = [...Array(firstWeekday).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "Asia/Dhaka" });

/**
 * Live GitHub activity: contribution graph for the last year plus the latest-pushed repos.
 * Data is fetched on the server and refreshed every few hours (see lib/github.ts).
 * If GitHub can't be reached, the missing part is hidden instead of breaking the page.
 */
export async function GitHub({ index = "02" }: { index?: string }) {
  const { contributions, repos, publicRepos, memberSince } = await getGitHubActivity(github.username);

  // Nothing to show at all: skip the section rather than render an empty block.
  if (!contributions && !repos) return null;

  const stats = [
    contributions && { label: "contributions / year", value: contributions.total.toLocaleString("en-US") },
    publicRepos !== null && { label: "public repos", value: String(publicRepos) },
    memberSince !== null && { label: "on github since", value: String(memberSince) },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <section id="github" className="scroll-mt-16 border-t border-rule">
      <Container className="py-20 sm:py-28">
        <SectionHeader
          index={index}
          path="github"
          title="Shipping in public"
          action={
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-ink font-mono text-sm hover:border-volt hover:text-volt"
            >
              @{github.username} ↗
            </a>
          }
        />

        {stats.length > 0 && (
          <Reveal className="mb-6 grid grid-cols-3 border border-rule bg-panel">
            {stats.map((stat, i) => (
              <div key={stat.label} className={cn("p-4 sm:p-5", i > 0 && "border-l border-rule")}>
                <p className="font-mono text-[10px] uppercase text-dim sm:text-[11px]">{stat.label}</p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</p>
              </div>
            ))}
          </Reveal>
        )}

        {contributions && (
          <Reveal className="border border-rule bg-panel p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-dim">
              <span>$ git log --since=&quot;1 year ago&quot;</span>
              <span className="hidden items-center gap-1 sm:flex" aria-hidden="true">
                less
                {([0, 1, 2, 3, 4] as const).map((level) => (
                  <span key={level} className={cn("h-2.5 w-2.5", levelClass[level])} />
                ))}
                more
              </span>
            </div>

            {/* Scrolls sideways on small screens; newest weeks are on the right */}
            <div className="overflow-x-auto pb-1" dir="rtl">
              <div
                className="inline-flex gap-[3px]"
                dir="ltr"
                role="img"
                aria-label={`${contributions.total} GitHub contributions in the last year`}
              >
                {toWeeks(contributions.days).map((week, w) => (
                  <div key={w} className="flex flex-col gap-[3px]">
                    {week.map((day, d) =>
                      day ? (
                        <span
                          key={day.date}
                          title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                          className={cn("h-[11px] w-[11px]", levelClass[day.level])}
                        />
                      ) : (
                        <span key={`pad-${d}`} className="h-[11px] w-[11px]" />
                      ),
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {repos && repos.length > 0 && (
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, i) => (
              <Reveal key={repo.name} delay={(i % 3) * 0.06}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col border border-rule bg-panel p-4 transition-colors hover:border-ink"
                >
                  <span className="flex items-center justify-between gap-3 font-mono text-[13px]">
                    <span className="truncate text-volt group-hover:underline">{repo.name}</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                  {repo.description && <span className="mt-1.5 line-clamp-2 text-sm text-dim">{repo.description}</span>}
                  <span className="mt-auto flex items-center gap-4 pt-3 font-mono text-[11px] text-dim">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: languageColor[repo.language] ?? "#888" }}
                        />
                        {repo.language}
                      </span>
                    )}
                    {repo.stars > 0 && <span>★ {repo.stars}</span>}
                    <span className="ml-auto">updated {formatDate(repo.pushedAt)}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
