import { FacebookLogo, InstagramLogo, TikTokLogo } from "./icons";
import type { DeliveryType, Product, ProductId, SocialItem } from "./types";

export const products: Record<ProductId, Product> = {
  barbajani: {
    id: "barbajani",
    name: "بربجاني",
    unitPrice: 7700,
    price: "7700 DA",
    headline: "بربجاني، خليهم يشمّو فيك ريحة الخلوي",
    description:
      "ريحة فاكهية، حلوة ومنعشة، داخلة بلمسة خشبية دافئة. عطر يخدم في النهار، في الليل، وفي الخرجات اللي تحب ريحتك تبقى فيها حاضرة بلا ما تكون ثقيلة.",
    cta: "اطلب بربجاني الآن",
    noteImage: "/notes-barbajani.webp",
    notes: [
      {
        stage: "top",
        label: "المقدمة",
        caption: "أول انطباع",
        ingredients: [
          "التوت الأحمر",
          "الخوخ",
          "فاكهة العاطفة",
          "رمل دافئ",
          "الإجاص",
          "الكاسيس الأسود",
        ],
      },
      {
        stage: "heart",
        label: "القلب",
        caption: "روح العطر",
        ingredients: ["زنبق الوادي"],
      },
      {
        stage: "base",
        label: "القاعدة",
        caption: "الأثر الباقي",
        ingredients: [
          "الفانيليا",
          "خشب الصندل",
          "الهليوتروبين",
          "المسك",
          "الباتشولي",
        ],
      },
    ],
    image: "/barbajani.webp",
    alt: "قارورة عطر بربجاني من DUKS Parfums",
    imageClassName:
      "h-[330px] w-[210px] sm:h-[430px] sm:w-[270px] lg:h-[min(76vh,690px)] lg:w-[min(34vw,470px)]",
    activeTilt: "-rotate-[4deg]",
    inactiveShift: "-translate-x-16 -rotate-[10deg]",
    glowClassName: "bg-cyan-200/25",
    shadow: "drop-shadow(-30px 41px 40px rgba(0, 0, 0, 0.25))",
  },
  taghit: {
    id: "taghit",
    name: "تاغيت",
    unitPrice: 7700,
    price: "7700 DA",
    headline: "تاغيت، دفء الصحراء في عطرك",
    description:
      "ريحة دافئة وهادية بطابع رملي أنيق. معمولة للي يحب عطر ثابت، رجولي، ومختلف بلا ما يكون مزعج.",
    cta: "اطلب تاغيت الآن",
    noteImage: "/notes-taghit.webp",
    notes: [
      {
        stage: "top",
        label: "المقدمة",
        caption: "انتعاش وتميّز",
        ingredients: ["البرغموت الصقلي", "الفلفل الوردي", "الخزامى"],
      },
      {
        stage: "heart",
        label: "القلب",
        caption: "فخامة شرقية",
        ingredients: ["العود", "البخور الأبيض", "إكليل الجبل"],
      },
      {
        stage: "base",
        label: "القاعدة",
        caption: "عمق وثبات",
        ingredients: ["الجلد", "المسك", "الفيتيفر الهايتي"],
      },
    ],
    image: "/taghit.webp",
    alt: "قارورة عطر تاغيت من DUKS Parfums",
    imageClassName:
      "h-[320px] w-[205px] sm:h-[420px] sm:w-[270px] lg:h-[min(74vh,670px)] lg:w-[min(33vw,455px)]",
    activeTilt: "rotate-[3deg]",
    inactiveShift: "translate-x-16 rotate-[9deg]",
    glowClassName: "bg-amber-300/35",
    shadow: "drop-shadow(-24px 38px 36px rgba(55, 31, 9, 0.32))",
  },
};

export const productOrder: ProductId[] = ["barbajani", "taghit"];
export const orderAnimationDurationMs = 4300;
export const mobileMessageDurationMs = 5000;

export const socialItems: SocialItem[] = [
  { label: "Facebook", Icon: FacebookLogo },
  { label: "TikTok", Icon: TikTokLogo },
  { label: "Instagram", Icon: InstagramLogo },
];

export const deliveryOptions: Array<{ id: DeliveryType; label: string }> = [
  { id: "home", label: "للباب" },
  { id: "desk", label: "للمكتب" },
];

export const wilayaOptions = [
  "الجزائر",
  "وهران",
  "قسنطينة",
  "سطيف",
  "عنابة",
  "بجاية",
  "تلمسان",
  "بسكرة",
] as const;

export type WilayaName = (typeof wilayaOptions)[number];

export const communeOptions: Record<WilayaName, string[]> = {
  الجزائر: ["حيدرة", "باب الزوار", "القبة", "بئر مراد رايس"],
  وهران: ["وهران", "السانية", "بئر الجير", "قديل"],
  قسنطينة: ["قسنطينة", "الخروب", "عين سمارة", "ديدوش مراد"],
  سطيف: ["سطيف", "العلمة", "عين ولمان", "بوقاعة"],
  عنابة: ["عنابة", "البوني", "الحجار", "سرايدي"],
  بجاية: ["بجاية", "أقبو", "تازمالت", "سيدي عيش"],
  تلمسان: ["تلمسان", "مغنية", "منصورة", "سبدو"],
  بسكرة: ["بسكرة", "طولقة", "سيدي عقبة", "زريبة الوادي"],
};

export const defaultWilaya = "الجزائر" satisfies WilayaName;
export const defaultCommune = communeOptions[defaultWilaya][0] ?? "";
