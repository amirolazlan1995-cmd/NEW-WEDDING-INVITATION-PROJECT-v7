"use client";

import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

type ImageItem = { src: string; alt: string; width: number; height: number };

export function Gallery({ images }: { images: readonly ImageItem[] }) {
  const [active, setActive] = useState<ImageItem | null>(null);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((image) => (
          <button
            key={image.src}
            className="mb-4 block w-full overflow-hidden rounded-[8px] border border-champagne/25 bg-white/40 shadow-aureate"
            onClick={() => setActive(image)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full object-cover transition duration-700 hover:scale-[1.035]"
              loading="lazy"
            />
          </button>
        ))}
      </div>
      {active ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-ink/86 p-4 backdrop-blur-xl" onClick={() => setActive(null)}>
          <Button size="icon" variant="ghost" className="absolute right-5 top-5 text-white" aria-label="Close gallery" onClick={() => setActive(null)}>
            <X className="h-5 w-5" />
          </Button>
          <Image src={active.src} alt={active.alt} width={active.width} height={active.height} className="max-h-[86vh] w-auto rounded-[8px] object-contain" priority />
        </div>
      ) : null}
    </>
  );
}
