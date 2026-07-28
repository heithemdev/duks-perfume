import { ShoppingBag } from "lucide-react";
import Image from "next/image";

import { kufi } from "./fonts";
import { OrderForm, type OrderFormProps } from "./OrderForm";
import { ProductBottle } from "./ProductBottle";
import { ProductIndicatorDots } from "./ProductControls";
import { ScentNotes } from "./ScentNotes";
import { ContactPhoneLink, SocialLinks } from "./SocialLinks";
import type { OrderAnimationState, Product, ProductId } from "./types";
import { cn } from "./utils";

type MobileHeroProps = {
  activeId: ProductId;
  activeProduct: Product;
  displayedPrice: string;
  isOrderFormOpen: boolean;
  isTaghit: boolean;
  orderAnimationState: OrderAnimationState;
  orderForm: Omit<OrderFormProps, "className" | "mode">;
  orderedProductId: ProductId | null;
  previewId: ProductId;
  previewProduct: Product;
  onOpenOrderForm: () => void;
  onSelectProduct: (id: ProductId) => void;
};

export function MobileHero({
  activeId,
  activeProduct,
  displayedPrice,
  isOrderFormOpen,
  isTaghit,
  orderAnimationState,
  orderForm,
  orderedProductId,
  previewId,
  previewProduct,
  onOpenOrderForm,
  onSelectProduct,
}: MobileHeroProps) {
  return (
    <section
      data-mobile-scroll
      className="relative z-20 h-[100svh] overflow-y-auto overflow-x-hidden px-5 pb-8 pt-5 lg:hidden"
    >
      <header className="relative z-30 flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-3">
          <SocialLinks itemClassName="flex h-10 w-10 items-center justify-center rounded-full border border-white/28 bg-black/14 text-white shadow-[0_10px_28px_rgba(0,0,0,0.18)] backdrop-blur-sm" />

          <ContactPhoneLink
            iconSize={15}
            className="inline-flex min-h-10 w-fit cursor-pointer items-center gap-2 rounded-full border border-white/28 bg-black/16 px-3 text-xs font-bold text-white shadow-[0_10px_28px_rgba(0,0,0,0.18)] outline-none backdrop-blur-sm transition active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white/80"
          />
        </div>

        <div className="relative h-16 w-28 shrink-0">
          <Image
            src="/logo.webp"
            alt="DUKS Parfums"
            fill
            priority
            draggable={false}
            sizes="112px"
            className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.38)]"
          />
        </div>
      </header>

      <div className="relative z-20 mt-7">
        <div
          dir="ltr"
          className="text-left drop-shadow-[0_12px_28px_rgba(0,0,0,0.28)]"
        >
          <p className="mb-1 text-sm font-bold text-white/64" dir="rtl">
            السعر
          </p>
          <p className="text-4xl font-bold leading-none text-white">
            {displayedPrice}
          </p>
          <p
            className="mt-3 text-base font-bold tracking-wide text-white/82"
            dir="rtl"
          >
            قارورة 90ml
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(previewId)}
          className="absolute right-0 top-1 flex min-h-[132px] w-24 flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-black/8 outline-none backdrop-blur-[2px] transition active:scale-[0.98]"
          aria-label={`اعرض عطر ${previewProduct.name}`}
        >
          <span className="relative block h-24 w-16">
            <span
              aria-hidden="true"
              className={cn(
                "absolute bottom-0 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full blur-2xl",
                previewProduct.glowClassName,
              )}
            />
            <Image
              src={previewProduct.image}
              alt={`${previewProduct.name} المنتج التالي`}
              fill
              draggable={false}
              sizes="64px"
              className="object-contain"
            />
          </span>

          <ProductIndicatorDots activeId={activeId} />
        </button>
      </div>

      <div className="pointer-events-none relative z-10 mt-2 flex h-[34svh] min-h-[235px] max-h-[310px] items-center justify-center">
        <ProductBottle
          activeId={activeId}
          mode="mobile"
          orderedProductId={orderedProductId}
          orderAnimationState={orderAnimationState}
        />
      </div>

      <section dir="rtl" className="relative z-20 mt-1 text-right">
        <h1
          className={cn(
            kufi.className,
            "text-[clamp(2rem,8.5vw,3rem)] font-bold leading-[1.14] text-white drop-shadow-[0_14px_34px_rgba(0,0,0,0.38)]",
          )}
        >
          {activeProduct.headline}
        </h1>

        <p className="mt-4 text-base font-medium leading-7 text-white/86 drop-shadow-[0_8px_24px_rgba(0,0,0,0.32)]">
          {activeProduct.description}
        </p>

        <ScentNotes product={activeProduct} />

        <button
          type="button"
          onClick={onOpenOrderForm}
          className={cn(
            "mt-6 inline-flex min-h-12 min-w-[225px] cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-base font-bold shadow-[0_18px_40px_rgba(0,0,0,0.24)] outline-none transition active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-white/80",
            isTaghit
              ? "bg-[#fff4df] text-[#2b1a0f]"
              : "bg-white text-[#101417]",
          )}
        >
          <ShoppingBag aria-hidden="true" size={19} strokeWidth={2.2} />
          {activeProduct.cta}
        </button>
      </section>

      <div
        dir="rtl"
        className={cn(
          "fixed inset-0 z-50 bg-black/38 backdrop-blur-sm transition duration-300",
          isOrderFormOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div
          className={cn(
            "absolute inset-x-3 bottom-3 max-h-[92svh] overflow-y-auto rounded-[30px] border border-white/22 px-4 pb-5 pt-5 shadow-[0_-22px_70px_rgba(0,0,0,0.35)] transition duration-500",
            isTaghit ? "bg-[#3a2415]/94" : "bg-[#082b3a]/94",
            isOrderFormOpen
              ? "translate-y-0 opacity-100"
              : "translate-y-full opacity-0",
          )}
        >
          <OrderForm {...orderForm} className="relative" mode="mobile" />
        </div>
      </div>
    </section>
  );
}
