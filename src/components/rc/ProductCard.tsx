import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/data";
import { formatINR } from "@/lib/pricing";
import { cn } from "@/lib/utils";
import { AddToCartButton } from "./AddToCartButton";
import { VariantSheet } from "./VariantSheet";
import { WishlistButton } from "./WishlistButton";

export const defaultVariantIndex = (p: Product) => (p.variants.length === 3 ? 1 : 0);

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const [sheet, setSheet] = useState(false);
  const vi = defaultVariantIndex(product);
  const v = product.variants[vi]!;
  const saving = v.mrp > v.price ? v.mrp - v.price : 0;
  const multi = product.variants.length > 1;

  return (
    <>
      <Link to="/product/$id" params={{ id: product.id }} className={cn("group flex flex-col transition active:scale-[0.99]", className)}>
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-cream">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={cn("h-full w-full object-cover transition duration-300 group-hover:scale-105", !product.inStock && "opacity-50 grayscale")}
          />
          <WishlistButton productId={product.id} className="absolute right-1.5 top-1.5" />
          <AddToCartButton productId={product.id} variantIndex={vi} className="absolute bottom-2 right-2 shadow-card" />
        </div>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="rounded-md bg-primary px-1.5 py-0.5 font-display text-sm font-extrabold text-primary-foreground">{formatINR(v.price)}</span>
          {saving > 0 && <span className="text-xs text-muted-foreground line-through">{formatINR(v.mrp)}</span>}
        </div>
        <p className="mt-1 flex min-h-4 items-center gap-1.5 text-[11px] font-extrabold text-leaf">
          {saving > 0 && (
            <>
              {formatINR(saving)} OFF <span className="h-px flex-1 border-t border-dashed border-border" />
            </>
          )}
        </p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.4em] font-sans text-[13px] font-bold leading-tight text-foreground">{product.name}</h3>
        {multi ? (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSheet(true);
            }}
            className="mt-1 inline-flex w-fit items-center gap-0.5 rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-semibold text-muted-foreground"
          >
            {v.label} <ChevronDown className="h-3 w-3" />
          </button>
        ) : (
          <p className="mt-1 text-[11px] font-semibold text-muted-foreground">{v.label}</p>
        )}
      </Link>
      {multi && <VariantSheet product={product} open={sheet} onOpenChange={setSheet} />}
    </>
  );
}
