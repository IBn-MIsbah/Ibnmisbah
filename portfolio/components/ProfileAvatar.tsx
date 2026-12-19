"use client";

import { useState } from "react";
import Image from "next/image";

interface ProfileAvatarProps {
  src: string | null | undefined;
  alt: string;
}

export function ProfileAvatar({ src, alt }: ProfileAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return null;
  }

  return (
    <div className="shrink-0 w-36 sm:w-44 md:w-48">
      <div className="border-2 border-black bg-[#fafaf7] shadow-[4px_4px_0_#000000] overflow-hidden">
        <div className="relative aspect-square w-full bg-[#efefeb]">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 176px, 192px"
            priority
            onError={() => setFailedSrc(src)}
            className="object-cover"
          />
        </div>
        <div className="border-t-2 border-black px-2.5 py-1 bg-white flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span>Portrait</span>
          <span>1:1</span>
        </div>
      </div>
    </div>
  );
}
