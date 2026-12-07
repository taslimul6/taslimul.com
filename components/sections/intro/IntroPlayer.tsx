"use client";

import Image from "next/image";
import { useState } from "react";
import { Tag } from "@/components/ui";

interface IntroPlayerProps {
  src: string;
  poster: string;
  duration: string;
}

/**
 * Click-to-play video. Until clicked it shows a designed thumbnail and loads nothing,
 * so the video file costs no bandwidth for visitors who never press play.
 *
 * The poster is a square headshot on a navy backdrop: it sits on the right of the 16:9 frame
 * and the frame is filled with the same navy, so the photo blends into a wide thumbnail.
 */
export function IntroPlayer({ src, poster, duration }: IntroPlayerProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden border border-ink bg-navy">
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 h-full w-full bg-black object-contain"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play intro video (${duration})`}
          className="group absolute inset-0 text-left"
        >
          <Image
            src={poster}
            alt=""
            width={1254}
            height={1254}
            priority
            sizes="(min-width: 1024px) 420px, 56vw"
            className="absolute bottom-0 right-0 h-full w-auto transition-transform duration-700 group-hover:scale-[1.03]"
          />
          {/* Soft blend between the flat navy and the photo's left edge */}
          <span
            className="absolute inset-y-0 right-[38%] w-1/4 bg-gradient-to-r from-navy to-transparent sm:right-[40%]"
            aria-hidden="true"
          />

          <Tag tone="lime" className="absolute left-4 top-4 text-[10px] sm:left-6 sm:top-6">
            INTRO
          </Tag>

          <span className="absolute left-4 top-1/2 flex -translate-y-1/2 items-center gap-4 sm:left-8">
            <span className="flex h-14 w-14 items-center justify-center bg-volt text-xl text-white transition-transform group-hover:scale-110 sm:h-20 sm:w-20 sm:text-2xl">
              ▶
            </span>
            <span className="hidden font-mono text-sm text-chalk sm:block">
              play_intro()
              <span className="block text-xs text-chalk/60">{duration} · sound on</span>
            </span>
          </span>

          <span className="absolute bottom-4 left-4 font-mono text-[10px] text-chalk/60 sm:bottom-6 sm:left-6">
            intro.mp4 — {duration}
          </span>
        </button>
      )}
    </div>
  );
}
