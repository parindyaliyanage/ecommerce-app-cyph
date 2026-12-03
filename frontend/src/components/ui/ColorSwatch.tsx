import { CheckIcon } from "@/components/icons";
import type { Color } from "@/types/catalog";

// White check on dark colors, black check on light colors such as White and Yellow
function isLightColor(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 186;
}

type ColorSwatchProps = {
  color: Color;
  selected: boolean;
  onClick: () => void;
};

// A round color button with a check mark when selected (filters and product page)
export default function ColorSwatch({ color, selected, onClick }: ColorSwatchProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      aria-label={color.name}
      title={color.name}
      style={{ backgroundColor: color.hexCode }}
      className="flex size-9 items-center justify-center rounded-full border border-line"
    >
      {selected && (
        <CheckIcon width={16} height={16} className={isLightColor(color.hexCode) ? "text-black" : "text-white"} />
      )}
    </button>
  );
}
