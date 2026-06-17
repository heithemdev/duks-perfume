import { productOrder, products } from "./data";
import type { ProductId } from "./types";
import { cn } from "./utils";

type ProductSelectorButtonsProps = {
  activeId: ProductId;
  onSelectProduct: (id: ProductId) => void;
};

export function ProductSelectorButtons({
  activeId,
  onSelectProduct,
}: ProductSelectorButtonsProps) {
  return (
    <div className="flex items-center gap-2" aria-label="اختيار العطر">
      {productOrder.map((id) => {
        const isActive = id === activeId;
        const product = products[id];

        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            aria-label={`اعرض عطر ${product.name}`}
            onClick={() => onSelectProduct(id)}
            className={cn(
              "h-2.5 cursor-pointer rounded-full outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white/80",
              isActive ? "w-9 bg-white" : "w-2.5 bg-white/45 hover:bg-white/70",
            )}
          />
        );
      })}
    </div>
  );
}

type ProductIndicatorDotsProps = {
  activeId: ProductId;
};

export function ProductIndicatorDots({ activeId }: ProductIndicatorDotsProps) {
  return (
    <span
      className="flex items-center justify-center gap-2"
      aria-label="اختيار العطر"
    >
      {productOrder.map((id) => {
        const isActive = id === activeId;

        return (
          <span
            key={id}
            className={cn(
              "block h-2.5 rounded-full transition-all",
              isActive ? "w-9 bg-white" : "w-2.5 bg-white/45",
            )}
          />
        );
      })}
    </span>
  );
}
