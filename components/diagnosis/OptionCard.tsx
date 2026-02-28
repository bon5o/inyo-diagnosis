"use client";

interface OptionCardProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

const baseClasses =
  "min-h-[48px] rounded-lg border-2 px-4 py-3 text-left text-base transition-colors";
const unselectedClasses =
  "border-[#d4d4d4] bg-white text-black hover:border-[#a3a3a3] hover:bg-[#fafafa]";
const selectedClasses =
  "border-[#9ec9a2] bg-[#CAE5CD] text-black";

export function OptionCard({ label, selected, onClick }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${selected ? selectedClasses : unselectedClasses}`}
    >
      {label}
    </button>
  );
}
