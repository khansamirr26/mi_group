"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Material } from "@/data/materials";
import { whatsappLink } from "@/data/contact";

export function MaterialCard({ material }: { material: Material }) {
  const [imageSource, setImageSource] = useState(material.image);
  const message = `Hello Mi Group, I am interested in ${material.name}. Please share more details anas bhencoo.`;

  return (
    <article className="group min-w-0 overflow-hidden border border-black/[0.08] bg-white transition duration-300 hover:-translate-y-1 hover:border-black/20 hover:shadow-[0_20px_50px_rgba(27,31,28,0.10)]">
      <div className="relative aspect-[1.2] overflow-hidden bg-[#d6d9d3] sm:aspect-[1.42]">
        <Image
          src={imageSource}
          alt={`${material.name} recycling material`}
          fill
          sizes="(max-width: 639px) 42vw, (max-width: 1023px) 45vw, 25vw"
          className="object-contain p-1 transition duration-700 group-hover:scale-[1.045] sm:object-cover sm:p-0"
          onError={() => {
            if (imageSource !== material.fallbackImage) setImageSource(material.fallbackImage);
          }}
        />
        <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate bg-white/90 px-1.5 py-1 text-[7px] font-semibold uppercase tracking-[0.08em] text-ink backdrop-blur sm:left-4 sm:top-4 sm:px-2.5 sm:py-1.5 sm:text-[9px] sm:tracking-[0.14em]">
          {material.category}
        </span>
      </div>
      <div className="p-2.5 sm:p-5">
        <div className="flex min-h-[104px] items-start justify-between gap-1.5 sm:min-h-[72px] sm:gap-3">
          <div className="min-w-0">
            <h3 className="text-[12px] font-semibold leading-[1.25] tracking-[-0.03em] sm:text-[16px]">{material.name}</h3>
            <p className="mt-1.5 max-w-[260px] text-[10px] leading-[1.45] text-[#747977] sm:mt-2 sm:text-[12px] sm:leading-[1.65]">{material.description}</p>
          </div>
          <ArrowUpRight size={17} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9ca19e] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink sm:h-[17px] sm:w-[17px]" />
        </div>
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex items-center justify-between border-t border-black/10 pt-3 text-[10px] font-semibold transition-colors hover:text-[#5c731b] sm:mt-5 sm:pt-4 sm:text-[11px]"
          aria-label={`Enquire about ${material.name} on WhatsApp`}
        >
          Enquire on WhatsApp <span className="text-[14px] sm:text-[16px]">↗</span>
        </a>
      </div>
    </article>
  );
}
