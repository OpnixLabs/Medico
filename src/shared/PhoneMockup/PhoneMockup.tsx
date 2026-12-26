import type React from "react";
import { cn } from "@/lib/utils";

export interface PhoneMockupProps {
  children: React.ReactNode;
  time?: string;
  elevated?: boolean;
  className?: string;
}

export function PhoneMockup({
  children,
  time = "9:41",
  elevated = false,
  className,
}: PhoneMockupProps) {
  return (
    <div
      className={cn(
        "relative mx-auto w-[274px] shrink-0 select-none sm:w-[282px]",
        elevated && "lg:-translate-y-16",
        className,
      )}
    >
      {/* Left hardware side buttons (action + volume up/down) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[102px] -left-[3px] h-6 w-[3px] rounded-l-sm bg-[#2a2c2b]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[140px] -left-[3px] h-11 w-[3px] rounded-l-sm bg-[#2a2c2b]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[192px] -left-[3px] h-11 w-[3px] rounded-l-sm bg-[#2a2c2b]"
      />

      {/* Right hardware power button */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[156px] -right-[3px] h-14 w-[3px] rounded-r-sm bg-[#2a2c2b]"
      />

      {/* Outer titanium bezel */}
      <div
        className={cn(
          "relative rounded-[44px] border-[1.5px] border-[#343634] bg-[#0e100f] p-[7px] ring-1 ring-white/10",
          elevated
            ? "shadow-[0_34px_70px_-20px_rgba(0,0,0,0.45),0_16px_32px_-14px_rgba(0,0,0,0.35)]"
            : "shadow-[0_26px_54px_-22px_rgba(0,0,0,0.38),0_12px_26px_-14px_rgba(0,0,0,0.28)]",
        )}
      >
        {/* Screen container */}
        <div className="relative h-[556px] w-full overflow-hidden rounded-[36px] bg-[#0a0c0b] text-white">
          {/* Dynamic Island with optical lens dot */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[10px] left-1/2 z-30 flex h-[22px] w-[86px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[6px]"
          >
            <span className="size-[9px] rounded-full bg-[#131926] ring-1 ring-white/10">
              <span className="block size-[4px] translate-x-[2px] translate-y-[2px] rounded-full bg-[#2b3f6b]/70" />
            </span>
          </div>

          {/* iOS Status Bar */}
          <div className="relative z-20 flex items-center justify-between px-6 pt-[11px] pb-1 text-[11px] font-semibold tracking-tight text-white/95">
            <span>{time}</span>
            <div className="flex items-center gap-[5px]" aria-hidden="true">
              {/* Cellular signal */}
              <svg
                width="15"
                height="10"
                viewBox="0 0 15 10"
                fill="currentColor"
                className="text-white"
                aria-hidden="true"
              >
                <rect x="0" y="6" width="2.4" height="4" rx="0.6" />
                <rect x="4" y="4" width="2.4" height="6" rx="0.6" />
                <rect x="8" y="2" width="2.4" height="8" rx="0.6" />
                <rect
                  x="12"
                  y="0"
                  width="2.4"
                  height="10"
                  rx="0.6"
                  opacity="0.38"
                />
              </svg>

              {/* Wi-Fi */}
              <svg
                width="13"
                height="10"
                viewBox="0 0 16 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                className="text-white"
                aria-hidden="true"
              >
                <path d="M1.5 4.2a9.8 9.8 0 0 1 13 0" />
                <path d="M4.2 7a6 6 0 0 1 7.6 0" />
                <circle
                  cx="8"
                  cy="10"
                  r="1"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>

              {/* Battery */}
              <span className="relative flex h-[10px] w-[20px] items-center rounded-[3px] border border-white/80 p-[1.5px]">
                <span className="block h-full w-[82%] rounded-[1px] bg-white" />
                <span className="absolute -right-[2.5px] h-[4px] w-[1.5px] rounded-r-full bg-white/70" />
              </span>
            </div>
          </div>

          {/* Screen content */}
          <div className="relative z-10 h-[calc(100%-30px)] w-full">
            {children}
          </div>

          {/* Bottom iOS Home Indicator */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[6px] left-1/2 z-30 h-[4px] w-[96px] -translate-x-1/2 rounded-full bg-white/45"
          />
        </div>
      </div>
    </div>
  );
}
