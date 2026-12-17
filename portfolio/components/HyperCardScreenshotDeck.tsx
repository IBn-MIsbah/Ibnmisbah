"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { cn } from "@/lib/utils";

interface HyperCardScreenshotDeckProps {
  title: string;
  screenshots: string[];
}

export function HyperCardScreenshotDeck({
  title,
  screenshots,
}: HyperCardScreenshotDeckProps) {
  const [index, setIndex] = useState(0);
  if (screenshots.length === 0) return null;

  const safeIndex = Math.min(index, screenshots.length - 1);

  return (
    <section
      aria-label="Project screenshots"
      className="hypercard-card"
    >
      <div className="bg-black text-white px-5 py-2.5 flex items-center justify-between">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
          Screenshots
        </h2>
        <span className="font-mono text-xs tabular-nums">
          {safeIndex + 1} of {screenshots.length}
        </span>
      </div>

      <div className="p-4 md:p-6 space-y-4">
        <div className="relative aspect-video border-2 border-black bg-[#efefeb] overflow-hidden">
          <ProjectThumbnail
            src={screenshots[safeIndex]}
            alt={`${title} screenshot ${safeIndex + 1}`}
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>

        {screenshots.length > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setIndex(
                  (safeIndex - 1 + screenshots.length) % screenshots.length,
                )
              }
              className="hypercard-btn px-3 py-1.5 text-xs"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Prev
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose screenshot">
              {screenshots.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeIndex}
                  aria-label={`Screenshot ${idx + 1}`}
                  onClick={() => setIndex(idx)}
                  className={cn(
                    "size-3 border border-black transition-colors",
                    idx === safeIndex ? "bg-black" : "bg-white hover:bg-black/25",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIndex((safeIndex + 1) % screenshots.length)}
              className="hypercard-btn px-3 py-1.5 text-xs"
            >
              Next
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
