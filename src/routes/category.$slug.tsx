import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowDownUp, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Page } from "@/components/rc/Page";
import { defaultVariantIndex, ProductCard } from "@/components/rc/ProductCard";
import { TopBar } from "@/components/rc/TopBar";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { categories, discountPercent, getCategory } from "@/lib/data";
import { getSubcategory, productsBySubcategory, subcategoriesOf, subcategoryImage } from "@/lib/subcategories";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/category/$slug")({
  validateSearch: (search: Record<string, unknown>): { sub?: string } =>
    typeof search["sub"] === "string" && search["sub"] ? { sub: search["sub"] } : {},
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `Fresh ${loaderData.category.name} | RocksCart` },
          { name: "description", content: `Buy fresh ${loaderData.category.name.toLowerCase()} online at the best prices. ${loaderData.category.tagline}.` },
          { property: "og:title", content: `Fresh ${loaderData.category.name} | RocksCart` },
          { property: "og:description", content: loaderData.category.tagline },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Category | RocksCart" }, { name: "robots", content: "noindex" }],
  }),
  component: CategoryPage,
});

type Sort = "relevance" | "low" | "high" | "discount";
type Filter = "all" | "offer" | "instock";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "offer", label: "On offer" },
  { id: "instock", label: "In stock" },
];

function CategoryPage() {
  const { category } = Route.useLoaderData();
  const [sort, setSort] = useState<Sort>("relevance");
  const [filter, setFilter] = useState<Filter>("all");
  const { sub } = Route.useSearch();
  const subs = subcategoriesOf(category.slug);
  const activeSub = getSubcategory(category.slug, sub);
  const total = productsBySubcategory(category.slug, activeSub?.id).length;

  const list = useMemo(() => {
    let items = productsBySubcategory(category.slug, activeSub?.id);
    if (filter === "offer") items = items.filter((p) => p.tags.includes("offer"));
    if (filter === "instock") items = items.filter((p) => p.inStock);
    const price = (p: (typeof items)[number]) => p.variants[defaultVariantIndex(p)]!.price;
    const off = (p: (typeof items)[number]) => discountPercent(p.variants[defaultVariantIndex(p)]!);
    if (sort === "low") items = [...items].sort((a, b) => price(a) - price(b));
    if (sort === "high") items = [...items].sort((a, b) => price(b) - price(a));
    if (sort === "discount") items = [...items].sort((a, b) => off(b) - off(a));
    return items;
  }, [category.slug, activeSub?.id, sort, filter]);

  return (
    <Page>
      <TopBar
        title={category.name}
        subtitle={`${activeSub ? `${activeSub.name} · ` : ""}${total} products`}
        fallback="/categories"
        right={
          <Link to="/search" search={{ q: "" }} aria-label="Search" className="grid h-10 w-10 place-items-center rounded-full bg-surface text-primary shadow-card">
            <Search className="h-5 w-5" />
          </Link>
        }
      />

      <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-3">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to="/category/$slug"
            params={{ slug: c.slug }}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-sm font-bold transition",
              c.slug === category.slug ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-foreground",
            )}
          >
            <img src={c.image} alt="" className="h-7 w-7 rounded-full object-cover" />
            {c.name}
          </Link>
        ))}
      </div>

      <div className="flex items-start border-t border-border">
        <nav aria-label="Sub-categories" className="no-scrollbar sticky top-16 flex max-h-[calc(100dvh-4rem)] w-[78px] shrink-0 flex-col overflow-y-auto border-r border-border pb-40">
          {[{ id: undefined, name: "All", image: category.image }, ...subs.map((s) => ({ id: s.id, name: s.name, image: subcategoryImage(s) }))].map((s) => {
            const on = s.id === activeSub?.id;
            return (
              <Link
                key={s.id ?? "all"}
                to="/category/$slug"
                params={{ slug: category.slug }}
                search={s.id ? { sub: s.id } : {}}
                replace
                activeOptions={{ exact: true, includeSearch: true }}
                className={cn(
                  "relative flex flex-col items-center gap-1.5 px-1.5 py-3 text-center text-[11px] leading-tight transition",
                  on ? "bg-leaf-soft font-extrabold text-primary" : "font-semibold text-muted-foreground",
                )}
              >
                {on && <span className="absolute inset-y-2 right-0 w-1 rounded-l-full bg-primary" />}
                <img src={s.image} alt="" loading="lazy" className={cn("h-12 w-12 rounded-full bg-cream object-cover", on && "ring-2 ring-primary")} />
                <span className="line-clamp-2">{s.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="min-w-0 flex-1">
          <div className="relative mx-3 mt-3 h-28 overflow-hidden rounded-2xl bg-primary">
            <img src={category.banner} alt="" className="absolute inset-0 h-full w-full object-cover object-right" />
            <div className={cn("relative z-10 flex h-full w-3/5 flex-col justify-center p-4", category.tone === "brand" ? "text-primary-foreground" : category.tone === "sun" ? "text-sun-foreground" : "text-primary")}>
              <p className="text-[10px] font-extrabold uppercase tracking-widest opacity-80">RocksCart Fresh</p>
              <h2 className="text-lg font-extrabold leading-tight">{activeSub?.name ?? category.name}</h2>
              <p className="text-[11px] opacity-85">{category.tagline}</p>
            </div>
          </div>

          <div className="sticky top-16 z-20 mt-2 flex items-center gap-2 bg-background/95 px-3 py-2 backdrop-blur">
            <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={filter === f.id}
                  className={cn(
                    "shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition",
                    filter === f.id ? "border-leaf bg-leaf-soft text-primary" : "border-border bg-surface text-muted-foreground",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <Select value={sort} onValueChange={(v) => setSort(v as Sort)}>
              <SelectTrigger aria-label="Sort products" className="h-8 w-auto shrink-0 gap-1 rounded-lg border-border bg-surface px-2 text-xs font-bold">
                <ArrowDownUp className="h-3.5 w-3.5 text-primary" />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="low">Price: Low to High</SelectItem>
                <SelectItem value="high">Price: High to Low</SelectItem>
                <SelectItem value="discount">Discount</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {list.length ? (
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 px-3 pt-2">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <p className="px-4 py-16 text-center text-sm text-muted-foreground">No products match this filter.</p>
          )}
        </div>
      </div>
    </Page>
  );
}
