import React from "react";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
  className?: string;
  buttonClassName?: string;
}

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
  className,
  buttonClassName,
}: CategoryFilterProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1 bg-[#fbfaf7] p-1 rounded-2xl sm:rounded-full shadow-[inset_0_0_0_1px_#ebe9e4,0_1px_2px_rgba(0,0,0,0.03)]",
        className
      )}
    >
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onSelect(cat)}
          className={cn(
            "px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11.5px] sm:text-[13px] font-medium transition-all duration-200 whitespace-nowrap",
            selected === cat
              ? "bg-[#141414] text-white shadow-sm"
              : "text-[#5c5b57] hover:text-[#111] hover:bg-[#f1efea]",
            buttonClassName
          )}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
