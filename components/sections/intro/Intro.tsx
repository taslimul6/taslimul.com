import { introVideo } from "@/data/site";
import { Container, Reveal } from "@/components/ui";
import { IntroPlayer } from "./IntroPlayer";

/**
 * Short personal intro video, right under the hero.
 * Left: a few words of context. Right: the click-to-play player.
 */
export function Intro() {
  return (
    <section id="intro" className="scroll-mt-16 border-b border-rule">
      <Container className="grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <Reveal>
          <p className="mb-3 font-mono text-xs text-volt">[▶] — /intro</p>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">{introVideo.title}</h2>
          <p className="mt-5 max-w-sm leading-relaxed text-dim">{introVideo.description}</p>
          <p className="mt-6 font-mono text-xs text-dim">
            duration: {introVideo.duration}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <IntroPlayer youtubeId={introVideo.youtubeId} poster={introVideo.poster} duration={introVideo.duration} />
        </Reveal>
      </Container>
    </section>
  );
}
