import Image from "next/image";

// White logos on the black bar. Sizes are the image files' own sizes.
const brands = [
  { name: "Versace", file: "versace", width: 167, height: 34 },
  { name: "Zara", file: "zara", width: 91, height: 38 },
  { name: "Gucci", file: "gucci", width: 156, height: 36 },
  { name: "Prada", file: "prada", width: 194, height: 32 },
  { name: "Calvin Klein", file: "calvin-klein", width: 207, height: 34 },
];

// id="brands" is the target of the "Brands" link in the header
export default function BrandBar() {
  return (
    <section id="brands" aria-label="Brands" className="bg-black">
      <ul className="page-container flex flex-wrap items-center justify-center gap-x-8 gap-y-5 py-10 lg:justify-between lg:py-11">
        {brands.map((brand) => (
          <li key={brand.name}>
            <Image
              src={`/images/brands/${brand.file}.png`}
              alt={brand.name}
              width={brand.width}
              height={brand.height}
              className="h-6 w-auto lg:h-auto"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
