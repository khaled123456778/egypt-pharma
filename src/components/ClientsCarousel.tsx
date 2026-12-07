"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Shield, Building2, CheckCircle2 } from "lucide-react";

interface Client {
  id: string;
  name: string;
  fullName: string;
  initials: string;
  category: string;
  color: string;
  logoUrl?: string;
}

const clients: Client[] = [
  {
    id: "alexandria",
    name: "Alexandria",
    fullName: "Alexandria Co. for Pharmaceuticals",
    initials: "AC",
    category: "Government & Private Sector",
    color: "#0284c7",
    logoUrl: "/images/clients/alexandria.jpg",
  },
  {
    id: "pharco",
    name: "PHARCO",
    fullName: "Pharco Pharmaceuticals Group",
    initials: "PH",
    category: "Multinational Healthcare",
    color: "#2563eb",
    logoUrl: "/images/clients/Pharco_-Logo.jpg",
  },
  {
    id: "october",
    name: "October",
    fullName: "October Pharma For Pharmaceutical Industries",
    initials: "OP",
    category: "Specialized Formulations",
    color: "#0d9488",
    logoUrl: "/images/clients/October-Pharma_logo.png",
  },
  {
    id: "cid",
    name: "C.I.D.",
    fullName: "Chemical Industries Development ( C I D )",
    initials: "CID",
    category: "National Pioneer",
    color: "#7c3aed",
    logoUrl: "/images/clients/cid.jpg",
  },
  {
    id: "misr",
    name: "Misr Co.",
    fullName: "Misr Company for Pharmaceuticals",
    initials: "MC",
    category: "Public Enterprise Partner",
    color: "#d97706",
    logoUrl: "/images/clients/misr-co.jpg",
  },
  {
    id: "memphis-ar",
    name: "ممفيس",
    fullName: "شركة ممفيس للأدوية والصناعات الكيماوية",
    initials: "MP",
    category: "Heritage Leader",
    color: "#059669",
    logoUrl: "/images/clients/memphis-ar.jpg",
  },
  {
    id: "eipico",
    name: "EIPICO",
    fullName: "Egyptian International Pharmaceutical Industries Co.",
    initials: "EP",
    category: "Top Tier Manufacturer",
    color: "#0284c7",
    logoUrl: "/images/clients/eipico.jpg",
  },
  {
    id: "amriya",
    name: "Amriya",
    fullName: "Amriya Pharmaceutical Industries",
    initials: "AP",
    category: "High-Volume Production",
    color: "#dc2626",
    logoUrl: "/images/clients/amriya.jpg",
  },
  {
    id: "hikma",
    name: "HEKMA",
    fullName: "Hikma Pharmaceuticals (أدوية الحكمة)",
    initials: "HP",
    category: "Global Healthcare",
    color: "#0891b2",
    logoUrl: "/images/clients/hikma-orig.png",
  },
  {
    id: "memphis",
    name: "Memphis",
    fullName: "Memphis Pharmaceuticals & Chemical Industries",
    initials: "MP",
    category: "Heritage Leader",
    color: "#059669",
    logoUrl: "/images/clients/memphis.png",
  },
  {
    id: "pharaonia",
    name: "Pharaonia Pharmaceutical",
    fullName: "Pharaonia Pharmaceuticals (Pharo Pharma)",
    initials: "PP",
    category: "Injectables & Liquids",
    color: "#4f46e5",
    logoUrl: "/images/clients/pharaonia.png",
  },
  {
    id: "sedico",
    name: "SEDICO",
    fullName: "Upper Egypt For Pharmaceutical Industries (SEDICO)",
    initials: "SD",
    category: "Strategic Pharma Leader",
    color: "#1e3a5f",
    logoUrl: "/images/clients/sedico.jpg",
  },
];

export default function ClientsCarousel() {
  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-center gap-4 sm:gap-5 mb-12">
        {clients.map((client) => (
          <div 
            key={client.id} 
            className="w-[calc(50%-0.5rem)] sm:w-[205px] relative overflow-hidden flex flex-col items-center text-center p-5 pt-6 rounded-2xl border border-slate-200 bg-white hover:border-sky-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
          >
            <span
              className="absolute top-0 left-0 right-0 h-1 opacity-80 group-hover:opacity-100 transition-opacity"
              style={{ backgroundColor: client.color }}
            />
            <div
              className="relative w-20 h-20 rounded-2xl flex items-center justify-center font-bold text-lg mb-3.5 border transition-transform duration-300 group-hover:scale-105 overflow-hidden bg-white"
              style={{
                borderColor: `${client.color}40`,
                color: client.color,
              }}
            >
              {client.logoUrl ? (
                <Image
                  src={client.logoUrl}
                  alt={client.name}
                  fill
                  className="object-contain p-2"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center font-bold text-lg"
                  style={{
                    background: `linear-gradient(135deg, ${client.color}15, ${client.color}30)`,
                    color: client.color,
                  }}
                >
                  <span>{client.initials}</span>
                </div>
              )}
            </div>
            <div className="flex flex-col items-center flex-1">
              <h4 className="text-base font-bold text-slate-800 mb-1">{client.name}</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-2">{client.fullName}</p>
              <div className="mt-auto inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                <CheckCircle2 size={12} color={client.color} />
                <span>Verified Partner</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 border border-slate-800 text-white shadow-xl">
        <div className="text-center md:text-left">
          <h4 className="text-lg sm:text-xl font-bold mb-1 text-white">Join Egypt's Most Respected Pharmaceutical Manufacturers</h4>
          <p className="text-sm text-slate-300">We supply custom tailored 28*18 mm caps, high-purity liners, and full batch traceability.</p>
        </div>
        <Link 
          href="/contact" 
          className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium text-sm transition-all shadow-md hover:shadow-sky-500/25 shrink-0"
        >
          Request Partner Samples
        </Link>
      </div>
    </div>
  );
}
