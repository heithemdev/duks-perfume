import { Truck } from "lucide-react";
import Image from "next/image";

import { kufi } from "./fonts";
import type { OrderAnimationState, OrderStageStyle, Product } from "./types";
import { cn } from "./utils";

type OrderAnimationLayerProps = {
  lastOrderWasMobile: boolean;
  orderAnimationRun: number;
  orderAnimationState: OrderAnimationState;
  orderedProduct: Product;
  orderStageStyle: OrderStageStyle | null;
  submittedPhoneText: string;
};

export function OrderAnimationLayer({
  lastOrderWasMobile,
  orderAnimationRun,
  orderAnimationState,
  orderedProduct,
  orderStageStyle,
  submittedPhoneText,
}: OrderAnimationLayerProps) {
  if (orderAnimationState === "idle") {
    return null;
  }

  const successMessage =
    orderedProduct.id === "taghit"
      ? "فخامة الصحراء راهي جاية ليك"
      : "ريحة الخلوي راهي جاية ليك";

  return (
    <div
      aria-hidden={orderAnimationState === "closing"}
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center"
    >
      {orderAnimationState === "closing" ? (
        <div
          key={orderAnimationRun}
          className="duks-order-center-stage"
          style={orderStageStyle ?? undefined}
        >
          {orderedProduct.id === "barbajani" ? (
            <>
              <Image
                src="/top-cutout.webp"
                alt=""
                width={1086}
                height={1448}
                priority
                fetchPriority="high"
                unoptimized
                draggable={false}
                sizes="(min-width: 1024px) 30vw, 58vw"
                className="duks-order-top"
              />
              <Image
                src="/bottom-cutout.webp"
                alt=""
                width={1448}
                height={1086}
                priority
                fetchPriority="high"
                unoptimized
                draggable={false}
                sizes="(min-width: 1024px) 29vw, 56vw"
                className="duks-order-bottom"
              />
            </>
          ) : (
            <Image
              src={orderedProduct.image}
              alt=""
              width={900}
              height={1400}
              priority
              fetchPriority="high"
              unoptimized
              draggable={false}
              sizes="(min-width: 1024px) 29vw, 56vw"
              className="duks-order-single"
            />
          )}
        </div>
      ) : lastOrderWasMobile ? (
        <div
          dir="rtl"
          role="status"
          aria-live="polite"
          className={cn(
            kufi.className,
            "duks-order-message mx-auto flex w-[min(90vw,520px)] flex-col items-center justify-center gap-3 rounded-[28px] border border-white/22 bg-black/26 p-6 text-center text-2xl font-bold leading-snug text-white shadow-[0_22px_70px_rgba(0,0,0,0.34)] backdrop-blur-md",
          )}
        >
          <span className="duks-order-message-icon flex h-12 w-12 shrink-0 items-center justify-center text-white">
            <Truck
              aria-hidden="true"
              className="h-full w-full"
              strokeWidth={2.1}
            />
          </span>

          <span>{successMessage}</span>

          <span className="max-w-[320px] text-base font-bold leading-7 text-white/84">
            راح نتصلو بيك على: <span dir="ltr">{submittedPhoneText}</span> باش
            نأكدو الطلب
          </span>
        </div>
      ) : (
        <div
          dir="rtl"
          role="status"
          aria-live="polite"
          className={cn(
            kufi.className,
            "duks-order-message flex w-[min(90vw,560px)] flex-col items-center justify-center gap-3 text-center text-2xl font-bold leading-snug text-white drop-shadow-[0_16px_34px_rgba(0,0,0,0.42)] sm:text-3xl",
          )}
        >
          <span className="duks-order-message-icon flex h-12 w-12 shrink-0 items-center justify-center text-white sm:h-14 sm:w-14">
            <Truck
              aria-hidden="true"
              className="h-full w-full"
              strokeWidth={2.1}
            />
          </span>

          <span>{successMessage}</span>
        </div>
      )}
    </div>
  );
}
