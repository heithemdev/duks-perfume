import { Noto_Kufi_Arabic, Tajawal } from "next/font/google";

export const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  display: "swap",
});
