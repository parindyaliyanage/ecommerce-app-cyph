import type { ReactNode } from "react";

type ChoicePillProps = {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
};

// A grey pill that turns black when selected, used for sizes (filters and product page)
export default function ChoicePill({ selected, onClick, children }: ChoicePillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-full px-5 py-2.5 text-sm ${selected ? "bg-black text-white" : "bg-surface text-muted hover:bg-black/10"}`}
    >
      {children}
    </button>
  );
}
