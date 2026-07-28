"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  communeOptions,
  defaultCommune,
  defaultWilaya,
  mobileMessageDurationMs,
  orderAnimationDurationMs,
  products,
  type WilayaName,
} from "./data";
import { DesktopHero } from "./DesktopHero";
import { DuksHeroStyles } from "./DuksHeroStyles";
import { HeroBackground } from "./HeroBackground";
import { MobileHero } from "./MobileHero";
import { OrderAnimationLayer } from "./OrderAnimationLayer";
import { tajawal } from "./fonts";
import type {
  DeliveryType,
  OrderAnimationState,
  OrderStageStyle,
  ProductId,
} from "./types";
import { cn, formatDa } from "./utils";

export function DuksLandingPage() {
  const [activeId, setActiveId] = useState<ProductId>("barbajani");
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [deliveryType, setDeliveryType] = useState<DeliveryType>("home");
  const [orderAnimationState, setOrderAnimationState] =
    useState<OrderAnimationState>("idle");
  const [orderAnimationRun, setOrderAnimationRun] = useState(0);
  const [orderStageStyle, setOrderStageStyle] =
    useState<OrderStageStyle | null>(null);
  const [orderedProductId, setOrderedProductId] = useState<ProductId | null>(
    null,
  );
  const [selectedWilaya, setSelectedWilaya] =
    useState<WilayaName>(defaultWilaya);
  const [selectedCommune, setSelectedCommune] = useState(defaultCommune);
  const [phone, setPhone] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState("");
  const [canPlaySound, setCanPlaySound] = useState(false);
  const [lastOrderWasMobile, setLastOrderWasMobile] = useState(false);

  const orderDoneTimeoutRef = useRef<number | null>(null);
  const orderStartTimeoutRef = useRef<number | null>(null);
  const mobileMessageResetTimeoutRef = useRef<number | null>(null);
  const barbajaniVideoRef = useRef<HTMLVideoElement | null>(null);
  const taghitVideoRef = useRef<HTMLVideoElement | null>(null);
  const barbajaniAudioRef = useRef<HTMLAudioElement | null>(null);
  const preloadedOrderImagesRef = useRef<HTMLImageElement[]>([]);

  const activeProduct = products[activeId];
  const orderedProduct = orderedProductId
    ? products[orderedProductId]
    : activeProduct;
  const previewId: ProductId =
    activeId === "barbajani" ? "taghit" : "barbajani";
  const previewProduct = products[previewId];
  const isTaghit = activeId === "taghit";
  const availableCommunes = communeOptions[selectedWilaya];
  const totalPrice = formatDa(activeProduct.unitPrice * quantity);
  const displayedPrice = isOrderFormOpen ? totalPrice : activeProduct.price;
  const submittedPhoneText =
    submittedPhone.trim().length > 0 ? submittedPhone.trim() : "رقمك";

  const syncAmbientSound = useCallback(
    (allowSound: boolean) => {
      const barbajaniVideo = barbajaniVideoRef.current;
      const taghitVideo = taghitVideoRef.current;
      const barbajaniAudio = barbajaniAudioRef.current;

      if (barbajaniVideo) {
        barbajaniVideo.muted = true;

        if (!isTaghit) {
          void barbajaniVideo.play().catch(() => undefined);
        } else {
          barbajaniVideo.pause();
        }
      }

      if (taghitVideo) {
        taghitVideo.volume = 0.45;
        taghitVideo.muted = !(allowSound && isTaghit);

        if (isTaghit) {
          void taghitVideo.play().catch(() => undefined);
        } else {
          taghitVideo.pause();
        }
      }

      if (barbajaniAudio) {
        barbajaniAudio.volume = 0.22;

        if (!isTaghit && allowSound) {
          void barbajaniAudio.play().catch(() => undefined);
        } else {
          barbajaniAudio.pause();
        }
      }
    },
    [isTaghit],
  );

  const primeSound = useCallback(() => {
    setCanPlaySound(true);
    syncAmbientSound(true);
  }, [syncAmbientSound]);

  const clearOrderTimers = useCallback(() => {
    if (orderDoneTimeoutRef.current !== null) {
      window.clearTimeout(orderDoneTimeoutRef.current);
      orderDoneTimeoutRef.current = null;
    }

    if (orderStartTimeoutRef.current !== null) {
      window.clearTimeout(orderStartTimeoutRef.current);
      orderStartTimeoutRef.current = null;
    }

    if (mobileMessageResetTimeoutRef.current !== null) {
      window.clearTimeout(mobileMessageResetTimeoutRef.current);
      mobileMessageResetTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearOrderTimers, [clearOrderTimers]);

  useEffect(() => {
    syncAmbientSound(canPlaySound);
  }, [canPlaySound, syncAmbientSound]);

  useEffect(() => {
    primeSound();

    const eventOptions: AddEventListenerOptions = { passive: true };
    const unlockSound = () => primeSound();

    window.addEventListener("pointerdown", unlockSound, eventOptions);
    window.addEventListener("touchstart", unlockSound, eventOptions);
    window.addEventListener("keydown", unlockSound, eventOptions);
    window.addEventListener("wheel", unlockSound, eventOptions);

    return () => {
      window.removeEventListener("pointerdown", unlockSound);
      window.removeEventListener("touchstart", unlockSound);
      window.removeEventListener("keydown", unlockSound);
      window.removeEventListener("wheel", unlockSound);
    };
  }, [primeSound]);

  useEffect(() => {
    const sources = [
      "/barbajani.webp",
      "/taghit.webp",
      "/top-cutout.webp",
      "/bottom-cutout.webp",
    ];

    preloadedOrderImagesRef.current = sources.map((source) => {
      const image = new window.Image();
      image.decoding = "async";
      image.fetchPriority = "high";
      image.src = source;
      void image.decode().catch(() => undefined);
      return image;
    });

    return () => {
      preloadedOrderImagesRef.current = [];
    };
  }, []);

  function resetOrderAnimation() {
    clearOrderTimers();
    setOrderAnimationState("idle");
    setOrderStageStyle(null);
    setOrderedProductId(null);
    setLastOrderWasMobile(false);
  }

  function measureVisibleOrderStage(productId: ProductId) {
    // Start the package flight from the bottle visible in the current layout.
    const candidates = Array.from(
      document.querySelectorAll<HTMLElement>(
        `[data-order-bottle="${productId}"]`,
      ),
    );

    const visibleBottle = candidates.find((candidate) => {
      const rect = candidate.getBoundingClientRect();
      const style = window.getComputedStyle(candidate);

      return (
        rect.width > 20 &&
        rect.height > 20 &&
        style.display !== "none" &&
        style.visibility !== "hidden" &&
        Number(style.opacity) !== 0
      );
    });

    if (!visibleBottle) {
      return null;
    }

    const rect = visibleBottle.getBoundingClientRect();
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    const width = isMobile
      ? Math.min(
          Math.max(rect.width * 0.62, 205),
          Math.min(window.innerWidth * 0.58, window.innerHeight * 0.46, 300),
        )
      : Math.min(
          Math.max(rect.width * 0.72, 230),
          Math.min(window.innerWidth * 0.48, window.innerHeight * 0.58, 480),
        );

    return {
      "--order-left": `${rect.left + rect.width / 2}px`,
      "--order-top": `${rect.top + rect.height / 2}px`,
      "--order-width": `${width}px`,
    } satisfies OrderStageStyle;
  }

  function openOrderForm() {
    primeSound();
    resetOrderAnimation();
    setIsOrderFormOpen(true);
  }

  function startOrderAnimation(
    productIdBeingOrdered: ProductId,
    isMobile: boolean,
  ) {
    const measuredStage = measureVisibleOrderStage(productIdBeingOrdered);

    if (measuredStage) {
      setOrderStageStyle(measuredStage);
    }

    setSubmittedPhone(phone);
    setLastOrderWasMobile(isMobile);
    setOrderedProductId(productIdBeingOrdered);
    setIsOrderFormOpen(false);
    setOrderAnimationRun((currentRun) => currentRun + 1);
    setOrderAnimationState("closing");

    orderDoneTimeoutRef.current = window.setTimeout(() => {
      setOrderAnimationState("done");
      orderDoneTimeoutRef.current = null;

      if (isMobile) {
        mobileMessageResetTimeoutRef.current = window.setTimeout(() => {
          setOrderAnimationState("idle");
          setOrderStageStyle(null);
          setOrderedProductId(null);
          setLastOrderWasMobile(false);
          mobileMessageResetTimeoutRef.current = null;
        }, mobileMessageDurationMs);
      }
    }, orderAnimationDurationMs);
  }

  function playOrderAnimation() {
    primeSound();
    clearOrderTimers();

    const productIdBeingOrdered = activeId;
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    if (isMobile) {
      const mobileScrollContainer = document.querySelector<HTMLElement>(
        "[data-mobile-scroll]",
      );

      mobileScrollContainer?.scrollTo({ top: 0, behavior: "smooth" });
      window.scrollTo({ top: 0, behavior: "smooth" });

      orderStartTimeoutRef.current = window.setTimeout(() => {
        startOrderAnimation(productIdBeingOrdered, true);
        orderStartTimeoutRef.current = null;
      }, 260);

      return;
    }

    startOrderAnimation(productIdBeingOrdered, false);
  }

  function updateQuantity(nextQuantity: number) {
    setQuantity(
      Number.isFinite(nextQuantity) && nextQuantity > 0
        ? Math.min(Math.floor(nextQuantity), 99)
        : 1,
    );
  }

  function updatePhone(nextPhone: string) {
    const digits = nextPhone.replace(/\D/g, "").slice(0, 10);

    if (digits.length === 1 && digits !== "0") {
      return;
    }

    if (digits.length >= 2 && !/^0[567]/.test(digits)) {
      return;
    }

    setPhone(digits);
  }

  function updateWilaya(nextWilaya: WilayaName) {
    setSelectedWilaya(nextWilaya);
    setSelectedCommune(communeOptions[nextWilaya][0] ?? "");
  }

  function selectProduct(id: ProductId) {
    primeSound();
    resetOrderAnimation();
    setActiveId(id);
    setIsOrderFormOpen(false);
    setQuantity(1);
    setDeliveryType("home");
    setSelectedWilaya(defaultWilaya);
    setSelectedCommune(defaultCommune);
  }

  const orderForm = {
    activeProduct,
    availableCommunes,
    deliveryType,
    isTaghit,
    phone,
    quantity,
    selectedCommune,
    selectedWilaya,
    totalPrice,
    onBack: () => {
      resetOrderAnimation();
      setIsOrderFormOpen(false);
    },
    onCommuneChange: setSelectedCommune,
    onDeliveryTypeChange: setDeliveryType,
    onPhoneChange: updatePhone,
    onQuantityChange: updateQuantity,
    onSubmit: playOrderAnimation,
    onWilayaChange: updateWilaya,
  };

  return (
    <main
      lang="ar-DZ"
      dir="rtl"
      data-duks-hero
      data-product={activeId}
      onClickCapture={primeSound}
      onDragStart={(event) => event.preventDefault()}
      className={cn(
        tajawal.className,
        "relative min-h-[100svh] overflow-hidden text-white transition-colors duration-700 lg:min-h-screen",
        isTaghit ? "bg-[#6f5132]" : "bg-[#07364b]",
      )}
    >
      <HeroBackground
        barbajaniAudioRef={barbajaniAudioRef}
        barbajaniVideoRef={barbajaniVideoRef}
        canPlaySound={canPlaySound}
        isTaghit={isTaghit}
        taghitVideoRef={taghitVideoRef}
      />

      <DesktopHero
        activeId={activeId}
        activeProduct={activeProduct}
        displayedPrice={displayedPrice}
        isOrderFormOpen={isOrderFormOpen}
        isTaghit={isTaghit}
        orderAnimationState={orderAnimationState}
        orderForm={orderForm}
        orderedProductId={orderedProductId}
        previewId={previewId}
        previewProduct={previewProduct}
        quantity={quantity}
        onOpenOrderForm={openOrderForm}
        onSelectProduct={selectProduct}
      />

      <MobileHero
        activeId={activeId}
        activeProduct={activeProduct}
        displayedPrice={displayedPrice}
        isOrderFormOpen={isOrderFormOpen}
        isTaghit={isTaghit}
        orderAnimationState={orderAnimationState}
        orderForm={orderForm}
        orderedProductId={orderedProductId}
        previewId={previewId}
        previewProduct={previewProduct}
        onOpenOrderForm={openOrderForm}
        onSelectProduct={selectProduct}
      />

      <OrderAnimationLayer
        lastOrderWasMobile={lastOrderWasMobile}
        orderAnimationRun={orderAnimationRun}
        orderAnimationState={orderAnimationState}
        orderedProduct={orderedProduct}
        orderStageStyle={orderStageStyle}
        submittedPhoneText={submittedPhoneText}
      />

      <DuksHeroStyles />
    </main>
  );
}
