import type { ReactNode } from "react";

// The large uppercase headings, such as "NEW ARRIVALS" and "YOU MIGHT ALSO LIKE"
export default function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-center font-display text-[32px] leading-tight uppercase lg:text-5xl ${className}`}>
      {children}
    </h2>
  );
}
