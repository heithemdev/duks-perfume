import { ShoppingBag } from "lucide-react";
import type { FormEvent } from "react";

import { deliveryOptions, wilayaOptions, type WilayaName } from "./data";
import { kufi } from "./fonts";
import type { DeliveryType, Product, ViewMode } from "./types";
import { cn } from "./utils";

const fieldLabelClassName = "block text-sm font-bold text-white/82";

const fieldClassName =
  "mt-2 h-12 w-full rounded-lg border border-white/30 bg-black/14 px-4 text-base font-medium text-white outline-none transition placeholder:text-white/45 focus:border-white/80 focus:bg-black/20 focus:ring-2 focus:ring-white/20";

const selectClassName = `${fieldClassName} cursor-pointer appearance-none pl-10`;

export type OrderFormProps = {
  activeProduct: Product;
  availableCommunes: string[];
  className: string;
  deliveryType: DeliveryType;
  isTaghit: boolean;
  mode: ViewMode;
  phone: string;
  quantity: number;
  selectedCommune: string;
  selectedWilaya: WilayaName;
  totalPrice: string;
  onBack: () => void;
  onCommuneChange: (commune: string) => void;
  onDeliveryTypeChange: (deliveryType: DeliveryType) => void;
  onPhoneChange: (phone: string) => void;
  onQuantityChange: (quantity: number) => void;
  onSubmit: () => void;
  onWilayaChange: (wilaya: WilayaName) => void;
};

export function OrderForm({
  activeProduct,
  availableCommunes,
  className,
  deliveryType,
  isTaghit,
  mode,
  phone,
  quantity,
  selectedCommune,
  selectedWilaya,
  totalPrice,
  onBack,
  onCommuneChange,
  onDeliveryTypeChange,
  onPhoneChange,
  onQuantityChange,
  onSubmit,
  onWilayaChange,
}: OrderFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-white/68">
            طلب {activeProduct.name}
          </p>
          <h2
            className={cn(
              kufi.className,
              mode === "mobile"
                ? "mt-1 text-2xl font-bold leading-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.28)]"
                : "mt-1 text-3xl font-bold leading-tight text-white drop-shadow-[0_12px_30px_rgba(0,0,0,0.28)]",
            )}
          >
            أكمل معلومات التوصيل
          </h2>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="min-h-10 cursor-pointer rounded-full border border-white/35 px-4 text-sm font-bold text-white outline-none transition hover:bg-white/12 focus-visible:ring-2 focus-visible:ring-white/80"
        >
          رجوع
        </button>
      </div>

      <div className={cn("grid gap-3", mode === "desktop" && "sm:grid-cols-2")}>
        <label
          className={cn(
            fieldLabelClassName,
            mode === "desktop" && "sm:col-span-2",
          )}
        >
          الاسم الكامل
          <input
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="اكتب اسمك الكامل"
            className={fieldClassName}
          />
        </label>

        <label className={fieldLabelClassName}>
          رقم الهاتف
          <input
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => onPhoneChange(event.currentTarget.value)}
            placeholder="0794 20 66 55"
            className={fieldClassName}
          />
        </label>

        <label className={fieldLabelClassName}>
          الولاية
          <span className="relative block">
            <select
              name="wilaya"
              value={selectedWilaya}
              onChange={(event) =>
                onWilayaChange(event.currentTarget.value as WilayaName)
              }
              className={selectClassName}
            >
              {wilayaOptions.map((wilaya) => (
                <option key={wilaya} value={wilaya}>
                  {wilaya}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 mt-1 -translate-y-1/2 text-sm text-white/70"
            >
              v
            </span>
          </span>
        </label>

        <label className={fieldLabelClassName}>
          البلدية
          <span className="relative block">
            <select
              name="commune"
              value={selectedCommune}
              onChange={(event) => onCommuneChange(event.currentTarget.value)}
              className={selectClassName}
            >
              {availableCommunes.map((commune) => (
                <option key={commune} value={commune}>
                  {commune}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 mt-1 -translate-y-1/2 text-sm text-white/70"
            >
              v
            </span>
          </span>
        </label>

        <div className={fieldLabelClassName}>
          الكمية
          <div className="mt-2 grid h-12 grid-cols-[48px_1fr_48px] overflow-hidden rounded-lg border border-white/30 bg-black/14 shadow-[0_12px_28px_rgba(0,0,0,0.12)]">
            <button
              type="button"
              aria-label="نقص الكمية"
              onClick={() => onQuantityChange(quantity - 1)}
              className="cursor-pointer border-l border-white/20 text-xl font-bold text-white outline-none transition hover:bg-white/12 focus-visible:bg-white/16"
            >
              -
            </button>
            <input
              name="quantity"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={quantity}
              onChange={(event) => {
                const cleanValue = event.currentTarget.value.replace(/\D/g, "");
                onQuantityChange(cleanValue ? Number(cleanValue) : 1);
              }}
              aria-label="الكمية"
              className="min-w-0 bg-transparent px-3 text-center text-lg font-bold text-white outline-none"
            />
            <button
              type="button"
              aria-label="زيد الكمية"
              onClick={() => onQuantityChange(quantity + 1)}
              className="cursor-pointer border-r border-white/20 text-xl font-bold text-white outline-none transition hover:bg-white/12 focus-visible:bg-white/16"
            >
              +
            </button>
          </div>
        </div>

        <div className={mode === "desktop" ? "sm:col-span-2" : ""}>
          <p className={fieldLabelClassName}>طريقة التوصيل</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {deliveryOptions.map((option) => {
              const isSelected = deliveryType === option.id;

              return (
                <label
                  key={option.id}
                  className={cn(
                    "flex min-h-12 cursor-pointer items-center justify-center rounded-lg border px-4 text-base font-bold text-white outline-none transition",
                    isSelected
                      ? "border-white bg-white/22 shadow-[0_14px_32px_rgba(0,0,0,0.18)]"
                      : "border-white/30 bg-black/12 hover:bg-white/10",
                  )}
                >
                  <input
                    type="radio"
                    name="deliveryType"
                    value={option.id}
                    checked={isSelected}
                    onChange={() => onDeliveryTypeChange(option.id)}
                    className="sr-only"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className={cn(
          "mt-5 flex gap-3 border-t border-white/20 pt-5",
          mode === "mobile"
            ? "flex-col"
            : "flex-col sm:flex-row sm:items-center sm:justify-between",
        )}
      >
        <div>
          <p className="text-sm font-bold text-white/68">المجموع</p>
          <p className="text-3xl font-bold text-white">{totalPrice}</p>
        </div>

        <button
          type="submit"
          className={cn(
            "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-base font-bold shadow-[0_18px_40px_rgba(0,0,0,0.24)] outline-none transition hover:translate-y-[-2px] focus-visible:ring-2 focus-visible:ring-white/80",
            isTaghit
              ? "bg-[#fff4df] text-[#2b1a0f]"
              : "bg-white text-[#101417]",
          )}
        >
          <ShoppingBag aria-hidden="true" size={19} strokeWidth={2.2} />
          تأكيد الطلب
        </button>
      </div>
    </form>
  );
}
