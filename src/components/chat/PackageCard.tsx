"use client";

import { useState } from "react";
import type { PackageTier } from "@/data/packages";

export interface ChatPackageItem {
  id: string;
  title: string;
  destination: string;
  country: string;
  duration: string;
  altitude: string;
  freefallDuration?: string;
  startingPriceDisplay: string;
  photoUrl: string;
  photoAlt: string;
  included: string[];
  notIncluded: string[];
  tiers: PackageTier[];
}

interface PackageCardProps {
  pkg: ChatPackageItem;
  onBookPackage: (packageId: string, tierId: string) => void;
  onAskMedia: (destination: string) => void;
}

export function PackageCard({ pkg, onBookPackage, onAskMedia }: PackageCardProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>(pkg.tiers[0]?.id ?? "");
  const activeTier = pkg.tiers.find((t) => t.id === selectedTierId) ?? pkg.tiers[0];
  const inclusions = activeTier?.inclusions ?? pkg.included;

  return (
    <div className="rounded-2xl border border-[#e7e7e7] bg-white overflow-hidden text-[#111111]">
      <div className="relative h-40 w-full bg-[#f3f4f6]">
        <img
          src={pkg.photoUrl}
          alt={pkg.photoAlt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <span className="absolute top-2.5 left-2.5 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#111111]">
          {pkg.duration} · {pkg.altitude}
        </span>
      </div>

      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]">
              {pkg.destination}, {pkg.country}
            </p>
            <h4 className="mt-0.5 text-[15px] font-semibold leading-snug text-[#111111]">
              {pkg.title}
            </h4>
          </div>
          <div className="text-right shrink-0">
            <span className="block text-[11px] text-[#6b6b6b]">Per person</span>
            <strong className="text-[16px] font-semibold tabular-nums text-[#111111]">
              {activeTier ? activeTier.priceDisplay : pkg.startingPriceDisplay}
            </strong>
          </div>
        </div>

        {pkg.tiers.length > 1 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5" role="group" aria-label="Package options">
            {pkg.tiers.map((tier) => {
              const selected = tier.id === activeTier?.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                    selected
                      ? "border-[#111111] bg-[#111111] text-white"
                      : "border-[#e7e7e7] bg-[#f3f4f6] text-[#2b2b2b] hover:border-[#111111]"
                  }`}
                >
                  {tier.name} · {tier.priceDisplay}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-3 border-t border-[#e7e7e7] pt-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6b6b6b]">
            What&apos;s included
          </p>
          <ul className="mt-1.5 space-y-1">
            {inclusions.slice(0, 5).map((item) => (
              <li key={item} className="flex items-start gap-1.5 text-[12.5px] text-[#2b2b2b]">
                <svg
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0fa36b]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onBookPackage(pkg.id, activeTier?.id ?? "")}
            className="flex-1 rounded-full bg-[#111111] px-3.5 py-2 text-xs font-medium text-white hover:bg-black transition-colors"
          >
            Select &amp; pick date
          </button>
          <button
            type="button"
            onClick={() => onAskMedia(pkg.destination)}
            className="rounded-full border border-[#e7e7e7] bg-white px-3 py-2 text-xs font-medium text-[#111111] hover:border-[#111111] transition-colors"
          >
            Photos &amp; video
          </button>
        </div>
      </div>
    </div>
  );
}
