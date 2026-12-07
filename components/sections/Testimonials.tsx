import { testimonials } from "@/data/site";
import { Container, Reveal, SectionHeader, Tag } from "@/components/ui";
import { isRealLink } from "@/lib/cn";

/**
 * Client reviews in a 3-column grid.
 * Renders nothing while `testimonials` in data/site.ts is empty.
 */
export function Testimonials({ index = "05" }: { index?: string }) {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-16 border-t border-rule">
      <Container className="py-20 sm:py-28">
        <SectionHeader index={index} path="reviews" title="What clients say" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} as="figure" delay={(i % 3) * 0.06} className="flex flex-col border border-rule bg-panel p-6">
              <div className="flex items-center justify-between">
                {t.rating ? (
                  <span className="font-mono text-sm text-volt" aria-label={`${t.rating} out of 5 stars`}>
                    {"★".repeat(t.rating)}
                    <span className="text-rule">{"★".repeat(Math.max(0, 5 - t.rating))}</span>
                  </span>
                ) : (
                  <span className="font-display text-4xl leading-none text-volt" aria-hidden="true">
                    “
                  </span>
                )}
                {t.source && <Tag className="text-[10px]">{t.source}</Tag>}
              </div>

              <blockquote className="mt-4 flex-1 leading-relaxed">“{t.quote}”</blockquote>

              <figcaption className="mt-5 border-t border-rule pt-4">
                <p className="font-display font-semibold">{t.name}</p>
                <p className="font-mono text-[11px] text-dim">
                  {t.role}
                  {isRealLink(t.url) && (
                    <>
                      {" · "}
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-volt hover:underline">
                        view review ↗
                      </a>
                    </>
                  )}
                </p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
