"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Youtube } from "lucide-react";

type VideoReelCardProps = {
  title: string;
  channel: string;
  url: string;
  channelUrl: string;
  thumbnail: string;
  views: string;
};

export function VideoReelCard({
  title,
  channel,
  url,
  channelUrl,
  thumbnail,
  views
}: VideoReelCardProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <article className="overflow-hidden rounded-[24px] border border-[#262522] bg-[#111110] p-6 text-[#f9f8f3] shadow-card-hover sm:p-7">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="relative mx-auto w-[176px] shrink-0 overflow-hidden rounded-2xl border border-[#f9f8f3]/15 bg-black sm:mx-0 sm:w-[162px]">
          {playing ? (
            <iframe
              src="https://www.youtube.com/embed/yzJ78A0MM6Y?autoplay=1&rel=0"
              title={`${title} — YouTube Short`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="aspect-[9/16] w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${title} (${views} views)`}
              className="group relative block w-full"
            >
              <Image
                src={thumbnail}
                alt={`${title} — AI-edited YouTube Short with ${views} views`}
                width={720}
                height={1280}
                sizes="(max-width: 640px) 176px, 162px"
                loading="eager"
                className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 grid place-items-center bg-black/25 transition-colors group-hover:bg-black/15">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-accent text-[#f9f8f3] shadow-card-hover transition-transform duration-200 group-hover:scale-110">
                  <Play size={18} className="ml-0.5 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-2.5 left-2.5 right-2.5 rounded-full bg-[#111110]/80 px-2.5 py-1 text-center font-mono text-[10px] uppercase tracking-[0.05em] text-[#f9f8f3] backdrop-blur-sm">
                Tap to play
              </span>
            </button>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-accent/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#f2a082]">
              AI Video Reel
            </span>
            <span className="inline-flex items-center rounded-full border border-[#f9f8f3]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#f9f8f3] tabular-nums">
              {views} views
            </span>
          </div>

          <h3 className="mt-4 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-[#f9f8f3]">
            &ldquo;{title}&rdquo;
          </h3>
          <p className="mt-3 text-sm leading-6 text-[#f9f8f3]/72">
            Directed, edited, and generated with modern AI video workflows — engineered for scroll-stopping hooks and high-retention pacing. Play right here or open on YouTube.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-[#f9f8f3] transition-colors hover:bg-accent-hover"
            >
              Open on YouTube <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#f9f8f3]/20 px-4 py-2 text-xs font-semibold text-[#f9f8f3]/90 transition-colors hover:border-[#f9f8f3]/50 hover:text-[#f9f8f3]"
            >
              <Youtube size={14} aria-hidden="true" /> {channel}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
