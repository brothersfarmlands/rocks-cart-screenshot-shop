import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Tag, Truck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Page } from "@/components/rc/Page";
import { TopBar } from "@/components/rc/TopBar";
import { BannerCarousel } from "@/components/rc/BannerCarousel";
import { ProductGrid } from "@/components/rc/ProductRail";
import { SectionHeader } from "@/components/rc/SectionHeader";
import { banners } from "@/lib/data";
import { getDealProducts } from "@/lib/deals";
import { coupons, FREE_DELIVERY_MIN, formatINR } from "@/lib/pricing";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/deals")({
  head: () => pageHead("My Deals", "Explore all RocksCart offers, coupon codes and discounted vegetables, fruits, pulses, oils and rice."),
  component: Deals,
});

function Deals() {
  const [copied, setCopied] = useState<string | null>(null);
  const deals = getDealProducts();
  return (
    <Page>
      <TopBar title="My Deals" subtitle="Fresh finds, extra savings" back={false} />
      <div className="space-y-6 pt-2">
        <BannerCarousel banners={banners} />
        <section>
          <SectionHeader title="Coupons & Offers" icon={<Tag className="h-5 w-5 text-sun" />} />
          <div className="space-y-3 px-4">
            {coupons.map((coupon) => (
              <article key={coupon.code} className="flex items-center justify-between gap-3 rounded-lg border border-sun/30 bg-sun-soft p-4">
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-primary">{coupon.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">{coupon.description}</p>
                  <p className="mt-2 text-sm font-extrabold text-primary">{coupon.code}</p>
                </div>
                <Button type="button" variant="outlineBrand" size="icon" aria-label={`Copy ${coupon.code}`} title={`Copy ${coupon.code}`} onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(coupon.code);
                    setCopied(coupon.code);
                    toast.success(`${coupon.code} copied`);
                  } catch {
                    toast.error(`Could not copy. Use code ${coupon.code}`);
                  }
                }}>
                  {copied === coupon.code ? <Check /> : <Copy />}
                </Button>
              </article>
            ))}
          </div>
        </section>
        <div className="mx-4 flex items-center gap-3 rounded-lg bg-secondary px-4 py-3 text-primary">
          <Truck className="h-6 w-6 shrink-0" />
          <p className="text-sm"><span className="font-extrabold">FREE delivery</span> on orders above {formatINR(FREE_DELIVERY_MIN)}</p>
        </div>
        <section>
          <SectionHeader title="All Product Deals" subtitle={`${deals.length} products with offers or savings`} />
          <ProductGrid products={deals} />
        </section>
      </div>
    </Page>
  );
}