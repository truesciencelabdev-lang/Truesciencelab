"use client";

import { Check } from "lucide-react";
import type { CardVariant } from "@/lib/shopCardProduct";

export const packPrice = (v: CardVariant) => v.salePrice || v.price;

/** "1 Vial" -> 1, "5-Kit" -> 5, "10-Kit" -> 10. */
export const packVialCount = (v: CardVariant) => parseInt(v.pack ?? "", 10) || 1;

/** Whole-percent saving per vial against buying the same size one vial at a time. */
export function packSavingPercent(v: CardVariant, packs: CardVariant[]): number {
  const single = packs.find((p) => packVialCount(p) === 1);
  if (!single || packVialCount(v) === 1) return 0;
  const separately = packPrice(single) * packVialCount(v);
  return separately > 0 ? Math.max(0, Math.round((1 - packPrice(v) / separately) * 100)) : 0;
}

function MiniVial() {
  return (
    <svg viewBox="0 0 12 22" className="w-[9px] sm:w-[10px] h-auto" aria-hidden="true">
      <rect x="2.5" y="0.5" width="7" height="3.5" rx="1" fill="#A9B7BC" />
      <rect x="4" y="4" width="4" height="2.5" fill="#D5E0E2" />
      <rect x="1" y="6" width="10" height="15.5" rx="2.4" fill="#0D1F30" />
      <rect x="1" y="11" width="10" height="5" fill="#2EE6B8" />
    </svg>
  );
}

interface PackPickerProps {
  packs: CardVariant[];
  activeSku: string;
  onSelect: (pack: string) => void;
}

/** One card per pack: a picture of the vials inside, the total, and the price per vial. */
export default function PackPicker({ packs, activeSku, onSelect }: PackPickerProps) {
  return (
    <div className="mt-5">
      <p id="pack-picker-label" className="text-[13px] font-semibold text-trl-black">
        How many vials?
      </p>
      <div
        role="group"
        aria-labelledby="pack-picker-label"
        className={`mt-3.5 grid gap-2 sm:gap-2.5 ${packs.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}
      >
        {packs.map((v) => {
          const active = v.sku === activeSku;
          const count = packVialCount(v);
          const saving = packSavingPercent(v, packs);
          return (
            <button
              key={v.sku}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(v.pack as string)}
              className={`relative flex flex-col items-center rounded-2xl border px-1.5 pt-5 pb-3 text-center cursor-pointer transition-[border-color,background-color,box-shadow] ${
                active
                  ? "border-trl-tealDark bg-trl-tealSoft/60 ring-1 ring-trl-tealDark"
                  : "border-trl-black/12 bg-white hover:border-trl-black/40"
              }`}
            >
              {saving > 0 && (
                <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-trl-tealDark px-2.5 py-0.5 text-[11px] font-bold text-white">
                  Save {saving}%
                </span>
              )}
              {active && (
                <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-trl-tealDark text-white">
                  <Check className="h-2.5 w-2.5 stroke-[3.5]" />
                </span>
              )}

              <span className="flex h-[46px] items-center justify-center" aria-hidden="true">
                <span
                  className="grid gap-x-[3px] gap-y-1"
                  style={{ gridTemplateColumns: `repeat(${Math.min(count, 5)}, auto)` }}
                >
                  {Array.from({ length: count }, (_, i) => (
                    <MiniVial key={i} />
                  ))}
                </span>
              </span>

              <span className="mt-2 text-[13.5px] sm:text-sm font-bold leading-tight text-trl-black">
                {count === 1 ? "1 vial" : `${count}-vial kit`}
              </span>
              <span className="mt-1 text-[14px] sm:text-[15px] font-bold leading-tight tabular-nums text-trl-black">
                ${packPrice(v).toFixed(2)}
              </span>
              <span className="mt-0.5 text-[11px] sm:text-xs leading-tight tabular-nums text-trl-muted">
                ${(packPrice(v) / count).toFixed(2)} per vial
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
