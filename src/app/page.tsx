import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Factory, 
  Layers, 
  Award, 
  Calendar, 
  Sparkles,
  MapPin,
  FileCheck,
  ChevronRight,
  Flame,
  Maximize2,
  ExternalLink
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import ClientsCarousel from "@/components/ClientsCarousel";
import FactoryFacadesSection from "@/components/FactoryFacadesSection";
import Reveal from "@/components/Reveal";

export default function HomePage() {
  const latestArticles = [
    {
      id: 1,
      title: "تهنئة ذكرى الإسراء والمعراج",
      category: "مناسبات دينية ورسمية",
      date: "يناير 2026",
      excerpt: "في ذكرى ليلة الإسراء والمعراج المباركة، نسأل الله تعالى أن يتقبل منا صالح الأعمال، وأن يعيد هذه الذكرى العطرة على مصر والأمتين العربية والإسلامية بالخير واليمن والبركات.",
      slug: "/blog",
      image: "/images/gallery/occasions/ايجيبت-الاسراء-والمعراج.jpg",
    },
    {
      id: 2,
      title: "رأس السنة الجديدة 2026",
      category: "تهاني ومناسبات",
      date: "ديسمبر 2025",
      excerpt: "إيجيبت فارما تتمنى لجميع شركاء النجاح من شركات الأدوية وكافة العاملين عاماً ميلادياً جديداً 2026 حافلاً بالإنجازات والتقدم ودوام الصحة والعافية.",
      slug: "/blog",
      image: "/images/gallery/occasions/ايجيبت-راس-السنة-2026.jpg",
    },
    {
      id: 3,
      title: "حكمة اليوم",
      category: "ثقافة الشركة",
      date: "ديسمبر 2025",
      excerpt: "“الفرق بين العادي والاستثنائي هو ذلك الجهد الإضافي الصغير.” التزامنا بمعايير الجودة الصارمة في تصنيع أغطية الأدوية هو ما يمنح شركاءنا راحة البال التامة.",
      slug: "/blog",
      image: "/images/blog/wisdom-today.jpg",
    },
    {
      id: 4,
      title: "الموظف المثالي الناجح",
      category: "تطوير الكوادر",
      date: "ديسمبر 2025",
      excerpt: "(الأمانة، الإخلاص، الولاء والانتماء) محاضرة بالمصنع لجميع العاملين بمدينة العاشر من رمضان لترسيخ أعلى معايير الانضباط ومراقبة جودة خطوط الإنتاج.",
      slug: "/blog",
      image: "/images/blog/مواصفات-الموظف-المثالي.png",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* =========================================================================
          SECTION 1: HERO SLIDER
          ========================================================================= */}
      <HeroSlider />

      {/* =========================================================================
          ACCREDITATION & CAPACITY TRUST BAR
          ========================================================================= */}
      <section className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white border-b border-slate-800">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <Reveal delay={0} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                <Award size={20} />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-white">Since 2000</div>
                <div className="text-[11px] text-slate-300">GAFI &amp; IDA Licensed</div>
              </div>
            </Reveal>
            <Reveal delay={80} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-white">ISO 9001:2015</div>
                <div className="text-[11px] text-slate-300">FDA &amp; EP Compliant</div>
              </div>
            </Reveal>
            <Reveal delay={160} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
                <Factory size={20} />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-white">1.45M+ / Day</div>
                <div className="text-[11px] text-slate-300">Aluminium &amp; PP Caps</div>
              </div>
            </Reveal>
            <Reveal delay={240} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                <Layers size={20} />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-white">Germany &amp; France</div>
                <div className="text-[11px] text-slate-300">100% European Materials</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: WHO WE ARE
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-100/60 border-b border-slate-200" id="who-we-are">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full mb-3">
                Company Profile
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                Who We Are
              </h2>
              <div className="w-16 h-1 bg-sky-600 rounded mb-6" />
              
              <p className="text-lg sm:text-xl font-medium text-slate-800 mb-4 leading-relaxed">
                Egypt Pharma for Pharmaceutical Industries Accessories, was founded on 18th June 2000.
              </p>
              
              <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed">
                Established as an Egyptian joint stock co. under Law 8 of 1997 &amp; operating under
                the direct control of <strong>“General Authority for Investment &amp; Free Zones” (GAFI)</strong> and holding <strong>Industrial Development Authority (IDA) License No. 2003/29971</strong>.
                Full paid capital: <strong>EGP 10,000,000.00</strong>.
              </p>

              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 size={20} className="text-sky-600 shrink-0 mt-0.5" />
                  <span>Egyptian Joint Stock Co. under Law 8 of 1997 (GAFI Regulated)</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 size={20} className="text-sky-600 shrink-0 mt-0.5" />
                  <span>Certified by Industrial Development Authority (IDA Reg: 2003/29971) &amp; ISO 9001:2015</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 size={20} className="text-sky-600 shrink-0 mt-0.5" />
                  <span>Full compliance with FDA and European Pharmacopeia regulations</span>
                </li>
                <li className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 size={20} className="text-sky-600 shrink-0 mt-0.5" />
                  <span>10th of Ramadan City Industrial Plant (Area A6, Plot 86)</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-4">
                <Link 
                  href="/about-us" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-pharma-blue hover:bg-pharma-navy text-white font-medium text-sm transition-all shadow-md"
                >
                  <span>Read More</span>
                  <ArrowRight size={16} />
                </Link>
                <Link 
                  href="/gallery" 
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-medium text-sm transition-all"
                >
                  <span>View Plant Gallery</span>
                </Link>
              </div>
            </div>

            {/* Visual Highlight Card with Authentic Factory Facade */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl min-h-[380px] sm:min-h-[420px] flex flex-col justify-end p-6 sm:p-8 text-white group bg-slate-950">
              <Image
                src="/images/gallery/outside/1a0ef828-9562-4e09-93d1-2dccaf274eff.jpg"
                alt="Egypt Pharma 10th of Ramadan Manufacturing Plant Main Facade"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-transparent" />
              
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-4xl sm:text-5xl font-black text-sky-400">2000</div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 flex items-center gap-1.5 backdrop-blur-md">
                    <FileCheck size={14} />
                    <span>IDA Reg: 2003/29971</span>
                  </span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-300">Headquarters &amp; Industrial Plant</div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  Situated in 10th of Ramadan City Industrial Zone (Area A6, Plot 86), with authorized capacity of 450,000 Aluminium Caps/day and 1,000,000 Plastic Caps/day.
                </p>
                <div className="p-3 rounded-lg bg-slate-900/80 border border-white/10 text-[11px] text-slate-300 backdrop-blur-sm">
                  <strong className="text-white block mb-0.5">European Raw Materials:</strong>
                  100% aluminium sheets (Alloy 8011) and virgin drug-contact polymers imported from Germany and France.
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2B: FACTORY EXTERIOR FACADES SHOWCASE (ALL 25 FACADE VIEWS)
          ========================================================================= */}
      <FactoryFacadesSection />

      {/* =========================================================================
          SECTION 3: WHAT WE DO (Core Product Lines)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white" id="what-we-do">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full mb-3">
              Manufacturing Expertise
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              What We Do
            </h2>
            <div className="w-16 h-1 bg-sky-600 rounded mx-auto mb-4" />
            <p className="text-sm sm:text-base text-slate-600">
              High-precision manufacturing engineered for sterile, pharmaceutical-grade primary packaging.
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-sky-50/70 border border-sky-100 text-center mb-10 max-w-4xl mx-auto">
            <h3 className="text-base sm:text-lg font-bold text-slate-800">
              We are using raw material (Aluminium Sheets &amp; Liners/Gasket) of very high quality,
              from European sources, mainly Germany &amp; France.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Aluminium */}
            <div className="flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-sky-300 hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/gallery/inside/IMG_5577-scaled.jpg"
                  alt="Aluminium P.P. Caps 28*18 mm"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-600/90 text-white shadow-md">
                  Aluminium
                </span>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
                    Aluminium
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    Our P.P. caps of size 28 * 18 mm are produced from special Aluminium alloys for deep drawing quality &amp; coated with hygienic lacquer withstanding sterilizing temperatures up to 130° C.
                  </p>
                </div>
                <Link href="/products#aluminium-caps" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 mt-auto pt-3 border-t border-slate-100">
                  <span>View Specifications</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* Card 2: Polyethylene */}
            <div className="flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-emerald-300 hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/gallery/Disinfection_(34).jpg"
                  alt="Polyethylene Liners & Gaskets"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600/90 text-white shadow-md">
                  FDA Liners
                </span>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    Polyethylene
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    All materials are in compliance with the European Standards &amp; FDA (Food &amp; Drug Administration USA) regulations, (Materials and articles intended to come into contact with food and pharmaceuticals).
                  </p>
                </div>
                <Link href="/products#pe-liners" className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700 mt-auto pt-3 border-t border-slate-100">
                  <span>Compliance Details</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>

            {/* Card 3: Polypropylene */}
            <div className="flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-purple-300 hover:shadow-xl transition-all duration-300 group">
              <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/gallery/inside/IMG_5648-scaled.jpg"
                  alt="Polypropylene (Plastic) Caps 28*18 mm"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-600/90 text-white shadow-md">
                  1,000,000 Caps/Day
                </span>
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">
                    Polypropylene
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    Recently we installed one production line for Polypropylene (Plastic) Caps 28*18, with a production capacity of 1,000,000 Caps / day and tamper-evident bottom ring.
                  </p>
                </div>
                <Link href="/products#pp-caps" className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-600 hover:text-purple-700 mt-auto pt-3 border-t border-slate-100">
                  <span>New Production Line</span>
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: REAL PLANT & FACILITY SHOWCASE
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-100/70 border-t border-b border-slate-200" id="facility-showcase">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-semibold mb-3 border border-sky-200">
                <Sparkles size={14} className="text-sky-600" />
                <span>Verified Cleanroom &amp; Safety Facility</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                Inside Our 10th of Ramadan Manufacturing Plant
              </h2>
              <div className="w-16 h-1 bg-sky-600 rounded mt-3 mb-3" />
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                Take a visual tour of our automated stamping lines, certified cleanrooms, rigorous sanitization protocols, and civil defense approved safety systems.
              </p>
            </div>
            <div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-all shadow-md hover:shadow-sky-500/25 whitespace-nowrap"
              >
                <span>View Complete Facility Gallery</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1: Production Line #2 */}
            <Link 
              href="/gallery"
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/gallery/Disinfection_(33).jpg"
                  alt="Production Line #2 Equipment & Air Curtain Sanitization"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600/90 text-white shadow-md">
                  Line #2 Sanitization
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1 leading-snug group-hover:text-sky-600 transition-colors">
                    Line #2 &amp; Air Curtains
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    Aerosol disinfection around high-speed stamping presses and boundary air partitions.
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Manufacturing Bay</span>
                  <span className="font-semibold text-sky-600">Inspect →</span>
                </div>
              </div>
            </Link>

            {/* Card 2: QC Test Lab */}
            <Link 
              href="/gallery"
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/gallery/Disinfection_(18).jpg"
                  alt="Quality Control & Capping Test Lab"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-600/90 text-white shadow-md">
                  QA Testing Lab
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1 leading-snug group-hover:text-sky-600 transition-colors">
                    Torque &amp; Capping Lab
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    Continuous sanitization of test presses, digital torque meters, and vacuum decay chambers.
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Quality Assurance</span>
                  <span className="font-semibold text-sky-600">Inspect →</span>
                </div>
              </div>
            </Link>

            {/* Card 3: Fire Pump Station */}
            <Link 
              href="/gallery"
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                <Image
                  src="/images/gallery/Fire-Fighting-Equipments_(6).jpg"
                  alt="Central Fire Pump Station"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-600/90 text-white shadow-md">
                  NFPA Fire Pumps
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1 leading-snug group-hover:text-sky-600 transition-colors">
                    Central Pump House
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    Redundant electric and diesel booster pump station powering internal &amp; external hydrants.
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Utility Building</span>
                  <span className="font-semibold text-sky-600">Inspect →</span>
                </div>
              </div>
            </Link>

            {/* Card 4: Official IDA Certificate */}
            <Link 
              href="/about-us"
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                <Image
                  src="/images/certificates/industrial-registry-certificate.jpg"
                  alt="Official IDA Industrial Registry Certificate"
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-600/90 text-white shadow-md">
                  Official IDA License
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1 leading-snug group-hover:text-sky-600 transition-colors">
                    السجل الصناعي المعتمد
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    Certified IDA License No. 2003/29971 authorizing 65M pharmaceutical caps per year.
                  </p>
                </div>
                <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Legal Accreditation</span>
                  <span className="font-semibold text-indigo-600">View Details →</span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: 20+ YEARS OF INDUSTRY LEADERSHIP
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-900 text-white" id="leadership">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="text-5xl sm:text-6xl font-black text-sky-400 mb-2">20+</div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">Years of Industry Leadership</h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
                Over two decades of dedication to the pharmaceutical sector. Our high-precision tooling,
                automated manufacturing lines, and ISO 9001:2015 certified QA testing have made Egypt Pharma the preferred
                closure supplier for Egypt&apos;s leading pharmaceutical companies.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white mb-0.5">450K</div>
                  <div className="text-xs text-slate-400">Aluminium Caps / Day</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                  <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mb-0.5">1M</div>
                  <div className="text-xs text-slate-400">Plastic PP Caps / Day</div>
                </div>
              </div>
              <Link 
                href="/about-us" 
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium text-sm transition-all shadow-lg hover:shadow-sky-500/25"
              >
                <span>Explore Our Journey</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
                <Image
                  src="/images/gallery/inside/IMG_5567-scaled.jpg"
                  alt="Egypt Pharma Gallery - 20 Years of Industry Leadership"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                  <span className="px-3 py-1 rounded-full bg-slate-900/85 border border-white/15 font-semibold">
                    10th of Ramadan Manufacturing Facility
                  </span>
                  <span className="px-3 py-1 rounded-full bg-sky-600/90 font-bold">
                    ISO 9001:2015
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: OUR CLIENTS
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white" id="clients">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full mb-3">
              Strategic Partnerships
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Our Clients
            </h2>
            <div className="w-16 h-1 bg-sky-600 rounded mx-auto mb-4" />
            <p className="text-sm sm:text-base text-slate-600">
              We take pride in being the trusted manufacturing partner for Egypt and the Middle East's
              most distinguished pharmaceutical companies.
            </p>
          </div>

          <ClientsCarousel />
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: LATEST NEWS & EVENTS
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-100/60 border-t border-b border-slate-200" id="latest-news">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full mb-3">
              News &amp; Events
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Latest Articles &amp; Updates
            </h2>
            <div className="w-16 h-1 bg-sky-600 rounded mx-auto mb-4" />
            <p className="text-sm sm:text-base text-slate-600">
              Stay connected with internal company events, official announcements, and manufacturing milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {latestArticles.map((article) => (
              <div 
                key={article.id} 
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden hover:border-sky-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {article.image && (
                  <div className="relative h-48 sm:h-56 w-full bg-slate-900 overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full border border-sky-100">
                        {article.category}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Calendar size={13} />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 leading-snug" dir="rtl">
                      {article.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6" dir="rtl">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-100">
                    <Link 
                      href={article.slug} 
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700"
                    >
                      <span>Read Full Article &amp; Lecture</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: FACTORY LOCATION & INTERACTIVE MAP
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white" id="factory-location">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full mb-3">
              Facility Location
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Visit Our Manufacturing Plant
            </h2>
            <div className="w-16 h-1 bg-sky-600 rounded mx-auto mb-4" />
            <p className="text-sm sm:text-base text-slate-600 mb-4">
              Located in 10th of Ramadan City (Plot 86, Zone A6), Egypt's premier industrial hub with strategic logistics connectivity.
            </p>
            <a
              href="https://maps.app.goo.gl/K8MmxJ2VgyLcqQrW9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-semibold transition-all shadow-md shadow-sky-500/20"
            >
              <span>Open Egypt Pharma on Google Maps</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="w-full h-[400px] sm:h-[480px] rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
            <iframe
              title="Egypt Pharma Factory Location"
              src="https://maps.google.com/maps?q=30.2362323,31.7477862&t=m&z=17&output=embed&iwloc=near"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
