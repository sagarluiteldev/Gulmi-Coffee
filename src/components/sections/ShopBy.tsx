import { Coffee, Globe2, PackageCheck, RotateCcw, Sprout } from "lucide-react";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { shopFilters } from "@/data/site";
import type { ShopFilter } from "@/types/site";

const filterIcons: Record<ShopFilter["icon"], typeof Globe2> = {
  origin: Globe2,
  taste: Coffee,
  processing: RotateCcw,
  varietal: Sprout,
  brand: PackageCheck,
};

export function ShopBy() {
  return (
    <section className="shop-by" id="origins" aria-labelledby="shop-by-title">
      <SectionEyebrow align="center">Shop By</SectionEyebrow>
      <h2 className="sr-only" id="shop-by-title">
        Shop Gulmi Coffee by coffee attributes
      </h2>
      <div className="shop-by__grid" data-stagger>
        {shopFilters.map((filter) => {
          const Icon = filterIcons[filter.icon];
          return (
            <div className="shop-by__item" key={filter.label} data-stagger-item>
              <span className="shop-by__icon">
                <Icon size={50} strokeWidth={1.8} />
              </span>
              <strong>{filter.label}</strong>
              <span>{filter.description}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
