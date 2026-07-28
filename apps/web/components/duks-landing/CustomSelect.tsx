"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "./utils";

type CustomSelectProps = {
  ariaLabel: string;
  isTaghit: boolean;
  name: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};

export function CustomSelect({
  ariaLabel,
  isTaghit,
  name,
  options,
  value,
  onChange,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();

  useEffect(() => {
    function closeFromOutside(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function closeFromEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeFromOutside);
    document.addEventListener("keydown", closeFromEscape);

    return () => {
      document.removeEventListener("pointerdown", closeFromOutside);
      document.removeEventListener("keydown", closeFromEscape);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mt-2">
      <input type="hidden" name={name} value={value} />

      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-12 w-full cursor-pointer items-center justify-between rounded-lg border border-white/30 bg-black/14 px-4 text-right text-base font-medium text-white outline-none transition hover:bg-black/18 focus:border-white/80 focus:ring-2 focus:ring-white/20"
      >
        <span>{value}</span>
        <ChevronDown
          aria-hidden="true"
          size={17}
          className={cn(
            "shrink-0 text-white/65 transition-transform duration-200",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <div
        id={listboxId}
        role="listbox"
        aria-label={ariaLabel}
        className={cn(
          "absolute inset-x-0 top-full z-[90] mt-2 max-h-48 overflow-y-auto rounded-xl border border-white/20 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.38)] backdrop-blur-xl transition duration-150",
          isTaghit ? "bg-[#3a2415]/98" : "bg-[#082b3a]/98",
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0",
        )}
      >
        {options.map((option) => {
          const isSelected = option === value;

          return (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={cn(
                "flex min-h-10 w-full cursor-pointer items-center justify-between rounded-lg px-3 text-right text-sm font-bold text-white outline-none transition hover:bg-white/10 focus-visible:bg-white/14",
                isSelected && "bg-white/12",
              )}
            >
              <span>{option}</span>
              {isSelected ? (
                <Check aria-hidden="true" size={15} strokeWidth={2.2} />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
