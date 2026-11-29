"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { weddingConfig } from "@/data/wedding-data";
import { FloralDivider } from "../traditional/OrnamentalBorders";
import { KalashIcon } from "../traditional/KalashIcon";
import { ArrowUp, Heart } from "lucide-react";

export const WeddingFooter: React.FC = () => {
  const { couple, weddingDateTime, shlokas } = weddingConfig;
  const [groomFather, groomMother] = couple.groom.parents.split(" and ");
  const [brideFather, brideMother] = couple.bride.parents.split(" and ");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#FFF8E9] text-[#4A0B1A] pt-16 pb-12 px-4 sm:px-6 border-t-2 border-[#C9A45C]/50 overflow-hidden text-center select-none">
      {/* Decorative center Kalash icon */}
      <div className="flex justify-center mb-4">
        <KalashIcon size={46} />
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Sacred Telugu Inscription */}
        <p className="font-telugu text-lg sm:text-xl font-bold text-[#8B1E2D] mb-1">
          {shlokas.teluguGanesha}
        </p>
        {shlokas.blessingTelugu?.trim() && (
          <p className="font-serif-royal text-sm text-[#9A7730] uppercase tracking-widest font-semibold mb-3">
            {shlokas.blessingTelugu}
          </p>
        )}

        <div className="mt-7 mb-5 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <article className="rounded-2xl border border-[#C9A45C]/60 bg-[#FFFDF8] p-3 shadow-sm sm:p-4">
            <h3 className="mb-3 font-serif-royal text-sm font-bold uppercase tracking-[0.16em] text-[#8B1E2D] sm:text-base">
              Groom&apos;s Family
            </h3>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#C9A45C]/50 bg-[#F5EBD8]/50">
              <Image
                src="/images/groom-parents.jpeg"
                alt="Groom's family photograph"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                unoptimized
                className="object-contain p-1"
              />
            </div>
            <div className="mt-3 space-y-2 text-center">
              <div>
                <p className="font-serif-royal text-xs font-semibold uppercase tracking-widest text-[#9A7730]">Father</p>
                <p className="font-serif-elegant text-sm leading-relaxed text-[#4A0B1A]">{groomFather}</p>
              </div>
              <div>
                <p className="font-serif-royal text-xs font-semibold uppercase tracking-widest text-[#9A7730]">Mother</p>
                <p className="font-serif-elegant text-sm leading-relaxed text-[#4A0B1A]">{groomMother}</p>
              </div>
              <div className="border-t border-[#C9A45C]/40 pt-2">
                <p className="font-serif-royal text-xs font-semibold uppercase tracking-widest text-[#9A7730]">Groom</p>
                <p className="font-serif-royal text-xl font-extrabold tracking-wide text-[#6D1429] sm:text-2xl">{couple.groom.name.toUpperCase()}</p>
              </div>
            </div>
          </article>

          <article className="rounded-2xl border border-[#C9A45C]/60 bg-[#FFFDF8] p-3 shadow-sm sm:p-4">
            <h3 className="mb-3 font-serif-royal text-sm font-bold uppercase tracking-[0.16em] text-[#8B1E2D] sm:text-base">
              Bride&apos;s Family
            </h3>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#C9A45C]/50 bg-[#F5EBD8]/50">
              <Image
                src="/images/bride-parents.jpeg"
                alt="Bride's family photograph"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                unoptimized
                className="object-contain p-1"
              />
            </div>
            <div className="mt-3 space-y-2 text-center">
              <div>
                <p className="font-serif-royal text-xs font-semibold uppercase tracking-widest text-[#9A7730]">Father</p>
                <p className="font-serif-elegant text-sm leading-relaxed text-[#4A0B1A]">{brideFather}</p>
              </div>
              <div>
                <p className="font-serif-royal text-xs font-semibold uppercase tracking-widest text-[#9A7730]">Mother</p>
                <p className="font-serif-elegant text-sm leading-relaxed text-[#4A0B1A]">{brideMother}</p>
              </div>
              <div className="border-t border-[#C9A45C]/40 pt-2">
                <p className="font-serif-royal text-xs font-semibold uppercase tracking-widest text-[#9A7730]">Bride</p>
                <p className="font-serif-royal text-xl font-extrabold tracking-wide text-[#6D1429] sm:text-2xl">{couple.bride.name.toUpperCase()}</p>
              </div>
            </div>
          </article>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="my-5 flex justify-center"
        >
          <Image
            src="/images/couple-namaste.png"
            alt="Bride and groom greeting with folded hands"
            width={1325}
            height={1920}
            loading="eager"
            unoptimized
            sizes="(max-width: 640px) 160px, 192px"
            className="h-auto w-40 sm:w-48 object-contain"
          />
        </motion.div>

        {/* Thank You Note */}
        <p className="font-serif-elegant italic text-xl sm:text-2xl text-[#6D1429] my-4 leading-relaxed">
          &ldquo;Your presence, love, and sacred blessings mean the world to us as we begin this new chapter.&rdquo;
        </p>

        <p className="text-xs uppercase tracking-widest text-[#9A7730] font-semibold mt-6 mb-1">
          With Love and Gratitude,
        </p>

        {/* Couple Names */}
        <h3 className="font-serif-royal text-3xl sm:text-4xl font-extrabold text-[#6D1429] tracking-wide">
          {couple.groom.name} & {couple.bride.name}
        </h3>

        {/* Date */}
        <p className="font-serif-royal text-sm text-[#8B1E2D] font-medium tracking-wider mt-2">
          {weddingDateTime.dateFormatted}, {weddingDateTime.muhurthamTime} ({weddingDateTime.muhurthamTelugu}) • {weddingConfig.venue.city}
        </p>

        <FloralDivider theme="maroon" className="my-8" />

        {/* Back to Top Button */}
        <div className="flex justify-center">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full border border-[#C9A45C] bg-[#FFFDF8] text-xs font-serif-royal font-semibold text-[#8B1E2D] hover:bg-[#6D1429] hover:text-[#FFF8E9] hover:border-[#6D1429] transition-all duration-300 shadow-sm cursor-pointer group"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Subtle Made with Love Line */}
        <div className="mt-8 text-xs text-[#8B1E2D]/60 flex items-center justify-center space-x-1 font-serif-royal">
          <span>Crafted with love for the wedding celebration of {couple.groom.name} & {couple.bride.name}</span>
        </div>
      </div>
    </footer>
  );
};
