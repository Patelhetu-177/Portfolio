"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import GardenMeadow from "@/components/ui/GardenMeadow";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-transparent pt-12 pb-0 overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a
              href="#"
              className="font-black text-xl tracking-tight text-slate-900 dark:text-white"
            >
              Hetu<span className="text-sky-500">Patel</span>
            </a>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
              Full Stack Web Developer &amp; Problem Solver
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-slate-600 dark:text-zinc-400">
            <a href="#about" className="hover:text-sky-500 transition-colors">
              About
            </a>
            <a href="#stats" className="hover:text-sky-500 transition-colors">
              Stats
            </a>
            <a href="#skills" className="hover:text-sky-500 transition-colors">
              Skills
            </a>
            <a href="#experience" className="hover:text-sky-500 transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-sky-500 transition-colors">
              Projects
            </a>
            <a href="#terminal" className="hover:text-sky-500 transition-colors">
              Terminal
            </a>
            <a href="#contact" className="hover:text-sky-500 transition-colors">
              Contact
            </a>
          </div>

          {/* Back to top circular button */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-3 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 dark:hover:text-white transition-colors border border-slate-200 dark:border-zinc-700"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Animated Garden Meadow (Grass, Flowers & Sway Animation) ── */}
      <div className="relative w-full mt-2 -mb-1 select-none pointer-events-none">
        <GardenMeadow />
      </div>
    </footer>
  );
}
