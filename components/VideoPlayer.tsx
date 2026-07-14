"use client";

import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  src: string;
  poster: string;
  active: boolean;
  onActivate: () => void;
  className?: string;
}

export function VideoPlayer({
  src,
  poster,
  active,
  onActivate,
  className = "",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

    if (!active) {
      video.pause();
      return;
    }

    if (!ready) {
      video.src = src;
      video.load();
      const onCanPlay = () => {
        video.play();
        setReady(true);
        video.removeEventListener("canplay", onCanPlay);
      };
      video.addEventListener("canplay", onCanPlay);
      return;
    }

    video.play();
  }, [active, src, ready, reducedMotion]);

  if (reducedMotion) {
    return (
      <div className={className}>
        <img
          src={poster}
          alt=""
          className="video-player__poster"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={className}
      onMouseEnter={onActivate}
      onFocusCapture={onActivate}
    >
      <img
        src={poster}
        alt=""
        className={`video-player__poster${active ? " video-player__poster--hidden" : ""}`}
        aria-hidden="true"
      />
      <video
        ref={videoRef}
        poster={poster}
        muted
        loop
        playsInline
        webkit-playsinline="true"
        preload="none"
        aria-hidden="true"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
        className={`video-player__video${active ? " video-player__video--visible" : ""}`}
      />
    </div>
  );
}
