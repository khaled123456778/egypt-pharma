"use client";

import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { Building2, Maximize2, X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";

interface FacadePhoto {
  id: string;
  title: string;
  titleAr: string;
  src: string;
}

const EXTERIOR_FACADES: FacadePhoto[] = [
  { id: "facade-main-1", title: "Egypt Pharma Main Plant Facade", titleAr: "الواجهة الرئيسية لمصنع إيجيبت فارما", src: "/images/gallery/outside/1a0ef828-9562-4e09-93d1-2dccaf274eff.jpg" },
  { id: "facade-main-2", title: "Plant Entrance & Corporate Gate (2023)", titleAr: "مدخل المصنع والواجهة الأمامية (2023)", src: "/images/gallery/outside/IMG-20230909-WA0013.jpg" },
  { id: "facade-main-3", title: "Factory Building Exterior View (2023)", titleAr: "المبنى الإداري وواجهة المصنع (2023)", src: "/images/gallery/outside/IMG-20230909-WA0012.jpg" },
  { id: "facade-main-4", title: "10th of Ramadan Industrial Plot 86", titleAr: "واجهة المصنع بمدينة العاشر من رمضان", src: "/images/gallery/outside/5999348f-1e9b-4d0b-91f6-91d89d95919c.jpg" },
  { id: "facade-main-5", title: "Plant Side Courtyard & Signage", titleAr: "الساحة الخارجية ولافتة المصنع", src: "/images/gallery/outside/74d89bd4-ad85-4522-9b16-9b7375a40e71.jpg" },
  { id: "facade-out-1", title: "Factory Exterior Angle #1", titleAr: "الواجهة الخارجية للمصنع #1", src: "/images/gallery/outside/out-side-factory-1-scaled.jpg" },
  { id: "facade-out-2", title: "Factory Exterior Angle #2", titleAr: "الواجهة الخارجية للمصنع #2", src: "/images/gallery/outside/out-side-factory-2-scaled.jpg" },
  { id: "facade-out-3", title: "Factory Exterior Angle #3", titleAr: "الواجهة الخارجية للمصنع #3", src: "/images/gallery/outside/out-side-factory-3-scaled.jpg" },
  { id: "facade-out-4", title: "Factory Exterior Angle #4", titleAr: "الواجهة الخارجية للمصنع #4", src: "/images/gallery/outside/out-side-factory-4-scaled.jpg" },
  { id: "facade-out-5", title: "Factory Exterior Angle #5", titleAr: "الواجهة الخارجية للمصنع #5", src: "/images/gallery/outside/out-side-factory-5-scaled.jpg" },
  { id: "facade-out-6", title: "Factory Exterior Angle #6", titleAr: "الواجهة الخارجية للمصنع #6", src: "/images/gallery/outside/out-side-factory-6-scaled.jpg" },
  { id: "facade-out-7", title: "Factory Exterior Angle #7", titleAr: "الواجهة الخارجية للمصنع #7", src: "/images/gallery/outside/out-side-factory-7-scaled.jpg" },
  { id: "facade-out-8", title: "Factory Exterior Angle #8", titleAr: "الواجهة الخارجية للمصنع #8", src: "/images/gallery/outside/out-side-factory-8-scaled.jpg" },
  { id: "facade-out-9", title: "Factory Exterior Angle #9", titleAr: "الواجهة الخارجية للمصنع #9", src: "/images/gallery/outside/out-side-factory-9-scaled.jpg" },
  { id: "facade-out-11", title: "Factory Exterior Angle #11", titleAr: "الواجهة الخارجية للمصنع #11", src: "/images/gallery/outside/out-side-factory-11-scaled.jpg" },
  { id: "facade-out-12", title: "Factory Exterior Angle #12", titleAr: "الواجهة الخارجية للمصنع #12", src: "/images/gallery/outside/out-side-factory-12-scaled.jpg" },
  { id: "facade-out-37", title: "Factory Exterior Angle #37", titleAr: "الواجهة الخارجية للمصنع #37", src: "/images/gallery/outside/out-side-factory-37.jpg" },
  { id: "facade-out-43", title: "Factory Exterior Angle #43", titleAr: "الواجهة الخارجية للمصنع #43", src: "/images/gallery/outside/out-side-factory-43.jpg" },
  { id: "facade-out-74", title: "Factory Exterior Angle #74", titleAr: "الواجهة الخارجية للمصنع #74", src: "/images/gallery/outside/out-side-factory-74-scaled.jpg" },
  { id: "facade-out-77", title: "Factory Exterior Angle #77", titleAr: "الواجهة الخارجية للمصنع #77", src: "/images/gallery/outside/out-side-77.jpg" },
  { id: "facade-out-78", title: "Factory Exterior Angle #78", titleAr: "الواجهة الخارجية للمصنع #78", src: "/images/gallery/outside/out-side-78.jpg" },
  { id: "facade-out-79", title: "Factory Exterior Angle #79", titleAr: "الواجهة الخارجية للمصنع #79", src: "/images/gallery/outside/out-side-79.jpg" },
  { id: "facade-out-79s", title: "Factory Exterior View #79", titleAr: "منظر خارجي للمصنع #79", src: "/images/gallery/outside/out-side-factory-79-scaled.jpg" },
  { id: "facade-out-81", title: "Factory Exterior Angle #81", titleAr: "الواجهة الخارجية للمصنع #81", src: "/images/gallery/outside/out-side-factory-81-scaled.jpg" },
  { id: "facade-out-83", title: "Factory Exterior Angle #83", titleAr: "الواجهة الخارجية للمصنع #83", src: "/images/gallery/outside/out-side-factory-83-scaled.jpg" },
];

export default function FactoryFacadesSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + EXTERIOR_FACADES.length) % EXTERIOR_FACADES.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % EXTERIOR_FACADES.length
    );
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, handlePrev, handleNext]);

  const visiblePhotos = showAll ? EXTERIOR_FACADES : EXTERIOR_FACADES.slice(0, 8);

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200" id="factory-facades">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-sky-700 text-xs font-semibold mb-3 border border-sky-200">
              <Building2 size={14} />
              <span>Plant Architecture &amp; Exterior Facades ({EXTERIOR_FACADES.length} Photos)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Factory Exterior &amp; Facades
            </h2>
            <div className="w-16 h-1 bg-sky-600 rounded mt-3 mb-3" />
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              Authentic architectural views of Egypt Pharma&apos;s manufacturing campus in 10th of Ramadan City (Area A6, Plot 86) — واجهات ومباني مصنع إيجيبت فارما الخارجية.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all shadow-sm"
            >
              <span>
                {showAll
                  ? "Show Featured Facades (8)"
                  : `Show All Facade Photos (${EXTERIOR_FACADES.length})`}
              </span>
            </button>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-all shadow-sm"
            >
              <span>Full Plant Gallery</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm hover:shadow-xl hover:border-sky-300 hover:-translate-y-1 transition-all duration-300 text-left aspect-[4/3]"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 size={14} />
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-xs font-bold leading-snug line-clamp-1">{photo.title}</div>
                <div className="text-[11px] text-sky-200 line-clamp-1" dir="rtl">
                  {photo.titleAr}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {mounted &&
        selectedIndex !== null &&
        createPortal(
          <div
            className="fixed inset-0 z-[999999] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="relative w-full max-w-5xl bg-slate-900 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close Facade Preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-slate-950 text-white flex items-center justify-center border border-white/20"
              >
                <X size={20} />
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Facade Photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-950/80 hover:bg-slate-950 text-white flex items-center justify-center border border-white/20"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Facade Photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-slate-950/80 hover:bg-slate-950 text-white flex items-center justify-center border border-white/20"
              >
                <ChevronRight size={24} />
              </button>
              <div className="relative w-full h-[65vh] sm:h-[75vh] bg-slate-950">
                <Image
                  src={EXTERIOR_FACADES[selectedIndex].src}
                  alt={EXTERIOR_FACADES[selectedIndex].title}
                  fill
                  priority
                  className="object-contain p-3"
                />
              </div>
              <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-white">
                <div>
                  <div className="font-bold text-sm sm:text-base">{EXTERIOR_FACADES[selectedIndex].title}</div>
                  <div className="text-xs text-sky-300" dir="rtl">{EXTERIOR_FACADES[selectedIndex].titleAr}</div>
                </div>
                <div className="text-xs font-semibold text-slate-400">
                  {selectedIndex + 1} / {EXTERIOR_FACADES.length}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
