"use client";

import React from "react";


const DOODLE_MASK = "url('/assets/bg-doodle.png')";
const FADE_DOWN =
  "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 50%, rgba(0,0,0,0) 100%)";

export function DoodleLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full">
      <div
        className="h-full w-full bg-slate-600/[0.14] dark:bg-white/[0.09]"
        style={{
          WebkitMaskImage: DOODLE_MASK,
          maskImage: DOODLE_MASK,
          WebkitMaskSize: "1600px auto",
          maskSize: "1600px auto",
          WebkitMaskRepeat: "repeat",
          maskRepeat: "repeat",
          WebkitMaskPosition: "top center",
          maskPosition: "top center",
        }}
      />
    </div>
  );
}

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden bg-[#f8fafc] dark:bg-[#09090b] transition-colors duration-500">
      <DoodleLayer />
    </div>
  );
}
