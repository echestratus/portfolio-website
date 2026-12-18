"use client";

import Image from "next/image";
import { Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type Hls from "hls.js/light";
import type { ProjectVideo } from "@/data/project-types";

export function ProjectVideos({ videos }: { videos: ProjectVideo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<ProjectVideo | null>(null);

  const playerRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = playerRef.current;
    if (!selected || !player) return;

    let stream: Hls | undefined;
    let closed = false;

    function fallback() {
      if (closed || !player || !selected) return;
      stream?.destroy();
      stream = undefined;
      player.onerror = null;
      player.src = selected.src;
    }

    // Pages can return a whole MP4 for a byte range. Fetch short segments instead.
    if (!selected.playlist) {
      fallback();
    } else if (player.canPlayType("application/vnd.apple.mpegurl")) {
      player.onerror = fallback;
      player.src = selected.playlist;
    } else {
      const playlist = selected.playlist;
      import("hls.js/light")
        .then(({ default: Hls }) => {
          if (closed) return;
          if (!Hls.isSupported()) return fallback();
          stream = new Hls({ maxBufferLength: 12, maxMaxBufferLength: 16, backBufferLength: 12 });
          stream.on(Hls.Events.ERROR, (_, error) => {
            if (error.fatal) fallback();
          });
          stream.loadSource(playlist);
          stream.attachMedia(player);
        })
        .catch(fallback);
    }

    return () => {
      closed = true;
      player.onerror = null;
      stream?.destroy();
      player.pause();
      player.removeAttribute("src");
      player.load();
    };
  }, [selected]);

  return (
    <section
      id="walkthrough"
      aria-labelledby="video-heading"
      className="mx-auto mt-10 max-w-6xl px-5 sm:mt-14 sm:px-8"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="video-heading"
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
        >
          Product videos
        </h2>
        <p className="text-xs text-muted">Indonesian audio Ã‚Â· English and Indonesian subtitles</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {videos.map((video) => (
          <a
            key={video.src}
            href={video.src}
            aria-haspopup="dialog"
            aria-label={`Play ${video.title}, ${video.duration}, ${video.size}`}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              if (!dialog.current?.showModal) return;
              event.preventDefault();
              setSelected(video);
              dialog.current.showModal();
            }}
            className="group overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/60"
          >
            <div className="relative aspect-video bg-black">
              <Image
                src={video.poster}
                alt=""
                fill
                sizes="(min-width: 1152px) 534px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/60 via-transparent to-transparent p-4">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-slate-950 transition-colors group-hover:bg-cyan-200">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
                <span className="rounded bg-black/75 px-2 py-1 font-mono text-xs text-white">
                  {video.duration}
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold tracking-tight">{video.title}</h3>
                <span className="shrink-0 font-mono text-xs text-muted">{video.size}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{video.description}</p>
            </div>
          </a>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="player-title"
        className="m-auto w-[min(96vw,68rem)] max-w-none rounded-xl border border-line bg-surface text-fg backdrop:bg-black/85"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="flex items-center justify-between gap-3 py-1 pr-1 pl-4">
          <h3 id="player-title" className="text-sm font-medium">{selected?.title}</h3>
          <button
            type="button"
            aria-label="Close video"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2"
            onClick={() => dialog.current?.close()}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {selected && (
          <video
            className="aspect-video max-h-[calc(90dvh-3.5rem)] w-full bg-black"
            aria-label={selected.title}
            ref={playerRef}
            controls
            playsInline
            autoPlay
            preload="none"
          >
            {selected.subtitles.map((track) => (
              <track
                key={track.language}
                kind="subtitles"
                src={track.src}
                srcLang={track.language}
                label={track.label}
                default={track.language === "en"}
              />
            ))}
          </video>
        )}
      </dialog>
    </section>
  );
}
