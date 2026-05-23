"use client";

import { cn } from "@/lib/utils";
import { CATEGORIES, type Category } from "@/lib/projects";

interface ProjectFiltersProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export function ProjectFilters({
  activeCategory,
  onCategoryChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer",
            activeCategory === category
              ? "bg-primary text-white"
              : "bg-transparent text-muted hover:text-primary border border-border hover:border-primary"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
