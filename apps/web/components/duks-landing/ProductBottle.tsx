import Image from "next/image";

import { productOrder, products } from "./data";
import type { OrderAnimationState, ProductId, ViewMode } from "./types";
import { cn } from "./utils";

type ProductBottleProps = {
  activeId: ProductId;
  mode: ViewMode;
  orderedProductId: ProductId | null;
  orderAnimationState: OrderAnimationState;
};

export function ProductBottle({
  activeId,
  mode,
  orderedProductId,
  orderAnimationState,
}: ProductBottleProps) {
  return (
    <>
      {productOrder.map((id) => {
        const product = products[id];
        const isActive = id === activeId;
        const isOrderedProduct = orderedProductId === product.id;
        const isPackingProduct =
          isOrderedProduct && orderAnimationState === "closing";
        const isHiddenAfterFlight =
          isOrderedProduct && orderAnimationState === "done";

        return (
          <div
            key={`${mode}-${product.id}`}
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isHiddenAfterFlight
                ? "-translate-y-12 scale-90 opacity-0 duration-0"
                : isActive
                  ? "translate-x-0 scale-100 opacity-100"
                  : cn("scale-75 opacity-0", product.inactiveShift),
            )}
          >
            <div
              data-order-bottle={product.id}
              className={cn(
                "relative transition-transform duration-700",
                mode === "desktop"
                  ? product.imageClassName
                  : "h-full w-[52vw] max-w-[240px]",
                isActive && product.activeTilt,
              )}
              style={{ filter: product.shadow }}
            >
              <div
                className={cn(
                  "duks-float relative h-full w-full",
                  isPackingProduct && "duks-original-bottle-pack",
                  isHiddenAfterFlight && "opacity-0",
                )}
              >
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  priority
                  fetchPriority="high"
                  unoptimized
                  draggable={false}
                  sizes={mode === "desktop" ? "34vw" : "52vw"}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
