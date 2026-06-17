export function DuksHeroStyles() {
  return (
    <style>{`
      html,
      body {
        min-height: 100%;
        overflow-x: hidden;
      }

      [data-duks-hero],
      [data-duks-hero] * {
        -webkit-user-select: none;
        user-select: none;
      }

      [data-duks-hero] input,
      [data-duks-hero] select,
      [data-duks-hero] textarea {
        -webkit-user-select: text;
        user-select: text;
      }

      [data-duks-hero] img,
      [data-duks-hero] video {
        -webkit-user-drag: none;
        user-drag: none;
      }

      @keyframes duks-float {
        0%,
        100% {
          transform: translateY(0) rotate(0deg);
        }
        50% {
          transform: translateY(-13px) rotate(1.5deg);
        }
      }

      @keyframes duks-original-bottle-pack {
        0%,
        54% {
          opacity: 1;
        }
        78%,
        100% {
          opacity: 0;
        }
      }

      @keyframes duks-package-top {
        0% {
          opacity: 0;
          transform: translate(calc(-50% + 9%), -142%) scale(0.98)
            rotate(1.5deg);
        }
        14% {
          opacity: 1;
        }
        64%,
        100% {
          opacity: 1;
          transform: translate(-50%, 0) scale(1) rotate(0deg);
        }
      }

      @keyframes duks-package-bottom {
        0% {
          opacity: 0;
          transform: translate(var(--package-bottom-start-x), 188%)
            scale(0.98) rotate(-1.5deg);
        }
        14% {
          opacity: 1;
        }
        64%,
        100% {
          opacity: 1;
          transform: translate(var(--package-bottom-x), 0) scale(1)
            rotate(0deg);
        }
      }

      @keyframes duks-order-flight {
        0%,
        66% {
          opacity: 1;
          transform: translate(-50%, -50%) rotate(-4deg) scale(1);
        }
        80% {
          opacity: 1;
        }
        100% {
          opacity: 0;
          transform: translate(-50%, calc(-50% - 126vh)) rotate(-8deg)
            scale(0.58);
        }
      }

      @keyframes duks-order-message {
        0% {
          opacity: 0;
          filter: blur(8px);
          transform: translate(4.5vw, 18px) scale(0.92);
        }
        100% {
          opacity: 1;
          filter: blur(0);
          transform: translate(4.5vw, 0) scale(1);
        }
      }

      @keyframes duks-order-message-icon {
        0% {
          opacity: 0;
          transform: translateY(14px) scale(0.76);
        }
        100% {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
      }

      .duks-float {
        animation: duks-float 7.5s ease-in-out infinite;
        transform-origin: center;
        will-change: transform;
      }

      .duks-original-bottle-pack {
        animation:
          duks-float 7.5s ease-in-out infinite,
          duks-original-bottle-pack 3.35s ease-in-out forwards;
      }

      .duks-order-center-stage {
        --package-width: clamp(330px, min(28vw, 52vh), 520px);
        --package-bottom-x: -58.2%;
        --package-bottom-start-x: calc(var(--package-bottom-x) - 9.4%);

        animation: duks-order-flight 4.3s cubic-bezier(0.16, 1, 0.3, 1)
          forwards;
        aspect-ratio: 1 / 1.865;
        left: var(--order-left, 50vw);
        position: fixed;
        top: var(--order-top, 50vh);
        transform: translate(-50%, -50%) rotate(-4deg);
        transform-origin: center;
        width: var(--order-width, var(--package-width));
        will-change: transform, opacity;
        z-index: 2;
      }

      .duks-order-top,
      .duks-order-bottom,
      .duks-order-single {
        height: auto;
        left: 50%;
        max-width: none;
        pointer-events: none;
        position: absolute;
        -webkit-user-drag: none;
        user-drag: none;
        user-select: none;
        will-change: transform, opacity;
      }

      .duks-order-top {
        animation: duks-package-top 3s cubic-bezier(0.16, 1, 0.3, 1)
          forwards;
        filter: drop-shadow(0 28px 36px rgba(0, 0, 0, 0.28));
        top: 0;
        width: 100%;
        z-index: 2;
      }

      .duks-order-bottom {
        animation: duks-package-bottom 3s cubic-bezier(0.16, 1, 0.3, 1)
          forwards;
        filter: drop-shadow(0 22px 34px rgba(0, 0, 0, 0.3));
        top: 58.7%;
        width: 89.55%;
        z-index: 3;
      }

      .duks-order-single {
        filter: drop-shadow(0 28px 42px rgba(0, 0, 0, 0.32));
        top: 50%;
        transform: translate(-50%, -50%);
        width: 100%;
        z-index: 3;
      }

      .duks-order-message {
        animation: duks-order-message 0.58s cubic-bezier(0.16, 1, 0.3, 1)
          both;
      }

      .duks-order-message-icon {
        animation: duks-order-message-icon 0.68s cubic-bezier(0.16, 1, 0.3, 1)
          0.08s both;
      }

      [data-product="taghit"] .duks-float {
        animation-duration: 8.25s;
      }

      @media (max-width: 1023px) {
        html,
        body {
          height: 100%;
          overflow: hidden;
        }

        @keyframes duks-order-message {
          0% {
            opacity: 0;
            filter: blur(8px);
            transform: translateY(18px) scale(0.92);
          }
          100% {
            opacity: 1;
            filter: blur(0);
            transform: translateY(0) scale(1);
          }
        }

        .duks-order-center-stage {
          --package-width: clamp(205px, 58vw, 300px);
        }

        .duks-order-message {
          transform: none;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        [data-duks-hero] *,
        [data-duks-hero] *::before,
        [data-duks-hero] *::after {
          animation-duration: 0.001ms !important;
          animation-iteration-count: 1 !important;
          scroll-behavior: auto !important;
          transition-duration: 0.001ms !important;
        }

        .duks-float {
          animation: none !important;
        }
      }
    `}</style>
  );
}
