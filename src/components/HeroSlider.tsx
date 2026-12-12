"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Award, Factory } from "lucide-react";

interface SlideData {
  id: number;
  badge: string;
  badgeIcon: React.ReactNode;
  title: string;
  highlight: string;
  description: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  bgGradient: string;
  bgImage: string;
  isEmblemSlide?: boolean;
  accentColor: string;
}

const slides: SlideData[] = [
  {
    id: 1,
    badge: "Established 18th June 2000 • GAFI Regulated",
    badgeIcon: <Award size={16} />,
    title: "Egypt Pharma",
    highlight: "for Pharmaceutical Industries Accessories",
    description:
      "Egyptian joint stock company under Law 8 of 1997, producing world-class Aluminium P.P. Caps (28*18 mm), FDA-compliant Polyethylene Liners, and Polypropylene Plastic Closures.",
    primaryCta: { text: "Read more", href: "/about-us" },
    secondaryCta: { text: "View Products", href: "/products" },
    bgGradient: "linear-gradient(90deg, rgba(15, 23, 42, 0.72) 0%, rgba(15, 23, 42, 0.42) 55%, rgba(15, 23, 42, 0.18) 100%)",
    bgImage: "/images/hero/hero-factory-facade.jpg",
    accentColor: "#357cbd",
  },
  {
    id: 2,
    badge: "Supplying Leading Pharmaceutical Giants",
    badgeIcon: <ShieldCheck size={16} />,
    title: "The Best Solution For",
    highlight: "Any Medical Company",
    description:
      "Trusted primary packaging supplier for Egypt's leading pharmaceutical companies including EIPICO, Pharco, October Pharma, CID, Memphis, Hikma, and Amriya.",
    primaryCta: { text: "Read more", href: "/customers" },
    secondaryCta: { text: "Contact Us", href: "/contact" },
    bgGradient: "linear-gradient(90deg, rgba(15, 23, 42, 0.72) 0%, rgba(13, 148, 136, 0.42) 55%, rgba(15, 23, 42, 0.22) 100%)",
    bgImage: "/images/hero/orig-slide-2.jpg",
    accentColor: "#38bdf8",
  },
  {
    id: 3,
    badge: "ISO 9001:2015 • European Materials & FDA Compliant",
    badgeIcon: <Factory size={16} />,
    title: "We Are Working For",
    highlight: "Your Safety",
    description:
      "Raw materials (Aluminium Sheets & Liners/Gaskets) imported from top European sources mainly Germany & France, processed under strict cleanroom & safety standards.",
    primaryCta: { text: "Read more", href: "/products" },
    secondaryCta: { text: "Factory Gallery", href: "/gallery" },
    bgGradient: "linear-gradient(135deg, #0f172a 0%, #0c4a6e 50%, #0f172a 100%)",
    bgImage: "/images/hero/orig-slide-3.jpg",
    isEmblemSlide: true,
    accentColor: "#60a5fa",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[current];

  return (
    <div
      className="relative min-h-[540px] sm:min-h-[600px] md:min-h-[640px] flex items-center overflow-hidden bg-slate-950 text-white"
      role="region"
      aria-label="Homepage Feature Showcase"
    >
      {/* Background Visual Layer with Crisp Next/Image Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {slides.map((s, idx) =>
          s.isEmblemSlide ? (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
              style={{ background: s.bgGradient }}
            />
          ) : (
            <div
              key={s.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                idx === current ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={s.bgImage}
                alt={s.title}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover object-center ${idx === current ? "animate-ken-burns" : ""}`}
              />
            </div>
          )
        )}
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div
            className={`${
              activeSlide.isEmblemSlide ? "lg:col-span-7" : "lg:col-span-8 max-w-2xl"
            } animate-fadeIn`}
            key={activeSlide.id}
          >
            {/* Badge */}
            <div 
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-5 border bg-slate-900/45 backdrop-blur-sm transition-all"
              style={{ borderColor: activeSlide.accentColor }}
            >
              <span style={{ color: activeSlide.accentColor }}>{activeSlide.badgeIcon}</span>
              <span className="text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">{activeSlide.badge}</span>
            </div>

            {/* Title */}
            <h1 className="font-bree text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {activeSlide.title}{" "}
              <span className="block sm:inline text-sky-300">
                {activeSlide.highlight}
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-white font-medium leading-relaxed mb-7 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              {activeSlide.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
              <Link
                href={activeSlide.primaryCta.href}
                className="font-montserrat w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-slate-950/35 hover:bg-slate-950/55 text-white border-2 border-white font-bold text-sm sm:text-base backdrop-blur-sm transition-all duration-200"
              >
                <span>{activeSlide.primaryCta.text}</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                href={activeSlide.secondaryCta.href}
                className="font-montserrat w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-pharma-blue hover:bg-pharma-navy text-white font-semibold text-sm sm:text-base shadow-md transition-all duration-200"
              >
                <span>{activeSlide.secondaryCta.text}</span>
              </Link>
            </div>
          </div>

          {activeSlide.isEmblemSlide && (
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px] rounded-full bg-white p-2 border-4 border-sky-400/60 shadow-2xl overflow-hidden animate-float">
                <Image
                  src={activeSlide.bgImage}
                  alt="Egypt Pharma Certified Closures Emblem"
                  fill
                  sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 340px"
                  className="object-contain p-1"
                  priority
                />
              </div>
            </div>
          )}
        </div>

        {/* Slider Controls (Arrows + Dots + Counter) */}
        <div className="mt-8 inline-flex w-full sm:w-auto items-center justify-between gap-6 px-4 py-2 rounded-full bg-slate-950/35 backdrop-blur-sm border border-white/15">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              onClick={prevSlide}
              aria-label="Previous Slide"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              onClick={nextSlide}
              aria-label="Next Slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Navigation Dots */}
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === current ? "w-8 bg-sky-400" : "w-2.5 bg-white/30 hover:bg-white/50"
                }`}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Slide Counter */}
          <div className="text-xs sm:text-sm font-semibold tracking-wider text-slate-400">
            <span className="text-white">0{current + 1}</span> / <span>0{slides.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
