import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { productsByCategory, type Category } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProductRail } from "./ProductRail";

/** Category tabs with a product row for the chosen category underneath. */
export function CategoryTabs({ categories, limit = 10 }: { categories: Category[]; limit?: number }) {
  const [slug, setSlug] = useState(categories[0]?.slug);
  const current = categories.find((c) => c.slug === slug) ?? categories[0];
  if (!current) return null;
  return (
    <div>
      <div className="no-scrollbar flex overflow-x-auto border-b border-border px-2">
        {categories.map((c) => {
          const on = c.slug === current.slug;
          return (
            <button
              key={c.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setSlug(c.slug)}
              className={cn(
                "flex w-[25%] min-w-[84px] shrink-0 flex-col items-center gap-1.5 border-b-2 px-1 pb-2 pt-1 text-xs transition",
                on ? "border-primary font-extrabold text-primary" : "border-transparent font-semibold text-muted-foreground",
              )}
            >
              <img src={c.image} alt="" className="h-14 w-14 rounded-full object-cover" />
              <span className="text-center leading-tight">{c.name}</span>
            </button>
          );
        })}
      </div>
      <div className="pt-4">
        <ProductRail products={productsByCategory(current.slug).slice(0, limit)} />
      </div>
      <Link
        to="/category/$slug"
        params={{ slug: current.slug }}
        className="mx-4 mt-2 flex items-center justify-center gap-1 rounded-xl bg-secondary py-2.5 text-sm font-extrabold text-primary"
      >
        See all {current.name} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
