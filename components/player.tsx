"use client";

import { useEffect, useRef } from "react";

type PlayerProps = {
  src: string;
  poster?: string;
  movieId: string;
};

export function Player({ src, poster, movieId }: PlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handler = async () => {
      const positionSec = Math.floor(video.currentTime);
      try {
        await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ movieId, positionSec }),
        });
      } catch (err) {
        console.error("Failed to persist progress", err);
      }
    };

    const interval = setInterval(handler, 8000);
    video.addEventListener("ended", handler);

    return () => {
      clearInterval(interval);
      video.removeEventListener("ended", handler);
    };
  }, [movieId]);

  return (
    <video
      ref={videoRef}
      controls
      poster={poster}
      className="aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black"
      src={src}
    />
  );
}

