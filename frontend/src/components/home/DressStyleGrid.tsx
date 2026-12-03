import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import type { DressStyle } from "@/types/catalog";

// The design alternates narrow (407px) and wide (684px) cards. Three columns of 407, 277 and 407
// give both widths: a narrow card takes one outer column, a wide card spans 407 + 277.
const cardLayout = ["lg:col-span-1", "lg:col-span-2", "lg:col-span-2", "lg:col-span-1"];

export default function DressStyleGrid({ dressStyles }: { dressStyles: DressStyle[] }) {
  return (
    <section className="page-container">
      <div className="rounded-[40px] bg-surface px-6 py-10 lg:px-16 lg:py-[70px]">
        <SectionHeading className="mb-7 lg:mb-16">Browse by dress style</SectionHeading>

        <ul className="grid gap-4 lg:grid-cols-[407fr_277fr_407fr] lg:gap-5">
          {dressStyles.map((style, index) => (
            <li key={style.id} className={cardLayout[index % cardLayout.length]}>
              <Link
                href={`/shop?style=${style.slug}`}
                className="group relative block h-[190px] overflow-hidden rounded-card bg-white lg:h-[289px]"
              >
                {/* The image already shows the style name, so the alt text carries it for screen readers */}
                <Image
                  src={style.imageUrl}
                  alt={style.name}
                  fill
                  sizes="(min-width: 1024px) 684px, 100vw"
                  className="object-cover object-left-top transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
