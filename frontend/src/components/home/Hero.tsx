import Image from "next/image";
import { SparkleIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/Button";

// Marketing figures from the design, not shop data
const stats = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

// On phones the third figure wraps to its own line, so it only has a divider on large screens
const statDividers = ["", "border-l border-line", "lg:border-l lg:border-line"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface-muted lg:min-h-[663px]">
      <div className="page-container relative z-10 pt-10 lg:py-24">
        <div className="max-w-[577px]">
          <h1 className="font-display text-4xl leading-[1.05] uppercase lg:text-[64px]">
            Find clothes that matches your style
          </h1>
          <p className="mt-5 text-sm text-muted lg:mt-8 lg:text-base">
            Browse through our diverse range of meticulously crafted garments, designed to bring out your
            individuality and cater to your sense of style.
          </p>
          <ButtonLink href="/shop" className="mt-6 w-full px-16 py-4 sm:w-auto lg:mt-8">
            Shop Now
          </ButtonLink>
        </div>

        <dl className="mt-5 flex flex-wrap justify-center gap-y-3 lg:mt-12 lg:justify-start">
          {stats.map((stat, index) => (
            // A <dl> needs the label (dt) before the value (dd); flex-col-reverse shows the value on top
            <div
              key={stat.label}
              className={`flex flex-col-reverse px-7 lg:px-8 lg:first:pl-0 ${statDividers[index]}`}
            >
              <dt className="text-xs text-muted lg:text-base">{stat.label}</dt>
              <dd className="text-2xl font-bold lg:text-[40px]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Below the text on phones, behind it on large screens */}
      <div className="relative aspect-[390/448] lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/hero.png"
          alt="A couple wearing denim jackets and white hoodies"
          fill
          preload
          sizes="100vw"
          className="object-cover object-[75%_center] lg:object-right"
        />
        <SparkleIcon className="absolute top-[10%] right-[5%] size-20 lg:top-[13%] lg:right-[6%] lg:size-26" />
        <SparkleIcon className="absolute top-[40%] left-[6%] size-11 lg:left-[52%] lg:size-14" />
      </div>
    </section>
  );
}
