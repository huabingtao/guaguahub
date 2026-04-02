"use client";

import { APP_CATEGORIES, Category } from "@/config/site";
import { cn } from "@/lib/utils";

interface CategoryPillsProps {
  selectedCategory: string;
  onSelectCategory: (category: Category) => void;
}

export function CategoryPills({ selectedCategory, onSelectCategory }: CategoryPillsProps) {
  return (
    <div className="flex items-center space-x-2 overflow-x-auto pb-4 no-scrollbar">
      {APP_CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
            selectedCategory === category
              ? "bg-foreground text-background shadow-lg scale-105"
              : "glass hover:bg-foreground/5"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
