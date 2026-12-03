"use client";

import Image from "next/image";
import { useState } from "react";

// The large image with clickable thumbnails: beside it on large screens, below it on phones
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row lg:gap-3.5">
      {images.length > 1 && (
        <ul className="flex gap-3 lg:w-[152px] lg:flex-col lg:gap-3.5">
          {images.map((image, index) => (
            <li key={`${image}-${index}`} className="flex-1 lg:flex-none">
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Show image ${index + 1} of ${images.length}`}
                aria-pressed={selected === index}
                className={`relative block aspect-square w-full overflow-hidden rounded-card border bg-product lg:aspect-[152/167] ${selected === index ? "border-black" : "border-transparent"}`}
              >
                <Image src={image} alt="" fill sizes="152px" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="relative aspect-square flex-1 overflow-hidden rounded-card bg-product lg:aspect-auto lg:h-[530px]">
        <Image
          src={images[selected]}
          alt={name}
          fill
          preload
          sizes="(min-width: 1024px) 444px, 100vw"
          className="object-contain"
        />
      </div>
    </div>
  );
}
