import { ShoppingBag } from "lucide-react";
import Image from "next/image";

import { kufi } from "./fonts";
import { OrderForm, type OrderFormProps } from "./OrderForm";
import { ProductBottle } from "./ProductBottle";
import { ProductSelectorButtons } from "./ProductControls";
import { ScentNotes } from "./ScentNotes";
import { ContactPhoneLink, SocialLinks } from "./SocialLinks";
import type { OrderAnimationState, Product, ProductId } from "./types";
import { cn, formatDa } from "./utils";

type DesktopHeroProps = {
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
  quantity: number;
  onOpenOrderForm: () => void;
  onSelectProduct: (id: ProductId) => void;
};

export function DesktopHero({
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
  quantity,
  onOpenOrderForm,
  onSelectProduct,
}: DesktopHeroProps) {
  return (
    <section className="relative z-20 hidden min-h-screen lg:block">
      <div className="absolute right-8 top-7 z-30 h-28 w-52">
        <Image
          src="/logo.webp"
          alt="DUKS Parfums"
          fill
          priority
          draggable={false}
          sizes="208px"
          className="object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.42)] contrast-125"
        />
      </div>

      <div className="mx-auto grid min-h-screen w-full max-w-[1500px] grid-cols-[minmax(0,0.76fr)_minmax(0,1.16fr)_minmax(0,1fr)] items-center gap-8 px-12 py-12">
        <aside
          dir="ltr"
          className="flex h-[calc(100vh-6rem)] min-w-0 flex-col items-start justify-between pb-20 pt-[22vh]"
        >
          <div className="text-left drop-shadow-[0_12px_28px_rgba(0,0,0,0.28)]">
            <p className="mb-1 text-sm font-medium text-white/72" dir="rtl">
              {isOrderFormOpen ? "المجموع" : "السعر"}
            </p>
            <p className="text-6xl font-bold leading-none text-white">
              {displayedPrice}
            </p>
            <p
              className="mt-3 text-sm font-bold tracking-wide text-white/82"
              dir="rtl"
            >
              قارورة 90ml
            </p>
            {isOrderFormOpen ? (
              <p className="mt-1 text-sm font-medium text-white/68" dir="rtl">
                {quantity} × {formatDa(activeProduct.unitPrice)}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(previewId)}
            className="group flex cursor-pointer items-end gap-3 text-left text-white outline-none transition duration-500 hover:translate-y-[-2px] focus-visible:translate-y-[-2px]"
            aria-label={`اعرض عطر ${previewProduct.name}`}
          >
            <span className="relative block h-36 w-24">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute bottom-0 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full blur-2xl transition duration-500",
                  previewProduct.glowClassName,
                )}
              />
              <Image
                src={previewProduct.image}
                alt={`${previewProduct.name} المنتج التالي`}
                fill
                draggable={false}
                sizes="96px"
                className="object-contain transition duration-500 group-hover:scale-105 group-focus-visible:scale-105"
              />
            </span>
            <span className="mb-4 flex flex-col gap-1 text-white/86">
              <span className="text-xs font-medium" dir="rtl">
                التالي
              </span>
              <span className="text-lg font-bold" dir="rtl">
                {previewProduct.name}
              </span>
            </span>
          </button>
        </aside>

        <section className="pointer-events-none relative flex min-h-[calc(100vh-7rem)] min-w-0 items-center justify-center">
          <ProductBottle
            activeId={activeId}
            mode="desktop"
            orderedProductId={orderedProductId}
            orderAnimationState={orderAnimationState}
          />
        </section>

        <section
          dir="rtl"
          className="w-full min-w-0 max-w-[520px] justify-self-end text-right"
        >
          <div className="relative min-h-[430px]">
            <div
              className={cn(
                "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOrderFormOpen
                  ? "pointer-events-none absolute inset-0 translate-y-4 opacity-0"
                  : "relative translate-y-0 opacity-100",
              )}
            >
              <h1
                className={cn(
                  kufi.className,
                  "min-h-[3.54em] text-6xl font-bold leading-[1.18] text-white drop-shadow-[0_14px_34px_rgba(0,0,0,0.32)]",
                )}
              >
                {activeProduct.headline}
              </h1>

              <p className="mt-5 min-h-[8rem] text-xl leading-8 text-white/86 drop-shadow-[0_8px_24px_rgba(0,0,0,0.28)]">
                {activeProduct.description}
              </p>

              <ScentNotes product={activeProduct} />

              <button
                type="button"
                onClick={onOpenOrderForm}
                className={cn(
                  "mt-7 inline-flex min-h-12 min-w-[230px] cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-base font-bold shadow-[0_18px_40px_rgba(0,0,0,0.24)] outline-none transition duration-300 hover:translate-y-[-2px] focus-visible:translate-y-[-2px] focus-visible:ring-2 focus-visible:ring-white/80",
                  isTaghit
                    ? "bg-[#fff4df] text-[#2b1a0f]"
                    : "bg-white text-[#101417]",
                )}
              >
                <ShoppingBag aria-hidden="true" size={19} strokeWidth={2.2} />
                {activeProduct.cta}
              </button>
            </div>

            <OrderForm
              {...orderForm}
              className={cn(
                "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isOrderFormOpen
                  ? "relative translate-y-0 opacity-100"
                  : "pointer-events-none absolute inset-0 translate-y-5 opacity-0",
              )}
              mode="desktop"
            />
          </div>
        </section>
      </div>

      <div className="absolute bottom-7 right-8 z-30 flex flex-col items-end gap-4">
        <ProductSelectorButtons
          activeId={activeId}
          onSelectProduct={onSelectProduct}
        />

        <div className="flex flex-wrap items-center justify-end gap-3 text-white">
          <SocialLinks itemClassName="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/12 text-white shadow-[0_10px_28px_rgba(0,0,0,0.18)]" />

          <ContactPhoneLink
            iconSize={16}
            className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-black/12 px-3 text-sm font-bold text-white shadow-[0_10px_28px_rgba(0,0,0,0.18)] outline-none transition duration-300 hover:bg-white/14 focus-visible:ring-2 focus-visible:ring-white/80"
          />
        </div>
      </div>
    </section>
  );
}
