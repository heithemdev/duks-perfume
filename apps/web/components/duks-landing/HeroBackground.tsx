import Image from "next/image";
import type { RefObject } from "react";

import { cn } from "./utils";

type HeroBackgroundProps = {
  barbajaniAudioRef: RefObject<HTMLAudioElement | null>;
  canPlaySound: boolean;
  isTaghit: boolean;
  taghitVideoRef: RefObject<HTMLVideoElement | null>;
};

export function HeroBackground({
  barbajaniAudioRef,
  canPlaySound,
  isTaghit,
  taghitVideoRef,
}: HeroBackgroundProps) {
  return (
    <div className="fixed inset-0">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 transition-colors duration-700",
          isTaghit
            ? "bg-[linear-gradient(135deg,#82603c_0%,#cba875_52%,#5a3920_100%)]"
            : "bg-[linear-gradient(135deg,#04283b_0%,#0f6f8d_50%,#042c3f_100%)]",
        )}
      />

      <video
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          isTaghit ? "opacity-0" : "opacity-100",
        )}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/background%20barbajani.mp4" type="video/mp4" />
      </video>

      <video
        ref={taghitVideoRef}
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          isTaghit ? "opacity-100" : "opacity-0",
        )}
        autoPlay
        muted={!canPlaySound || !isTaghit}
        loop
        playsInline
        preload="metadata"
      >
        <source src="/background taghit.mp4" type="video/mp4" />
      </video>

      <Image
        src="/sandy.png"
        alt=""
        fill
        priority
        draggable={false}
        sizes="100vw"
        className={cn(
          "object-cover transition-opacity duration-700",
          isTaghit ? "opacity-45" : "opacity-0",
        )}
      />

      <audio ref={barbajaniAudioRef} src="/barbajani.mp3" loop preload="auto" />

      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 transition-colors duration-700",
          isTaghit
            ? "bg-[radial-gradient(circle_at_48%_42%,rgba(255,239,200,0.16),transparent_35%),linear-gradient(90deg,rgba(48,27,12,0.52),rgba(35,22,13,0.08)_44%,rgba(26,16,10,0.54))]"
            : "bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.18),transparent_32%),linear-gradient(90deg,rgba(2,18,27,0.54),rgba(2,24,35,0.12)_45%,rgba(2,16,25,0.68))]",
        )}
      />
    </div>
  );
}
