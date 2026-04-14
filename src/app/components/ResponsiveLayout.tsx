import { ReactNode } from "react";

interface ResponsiveLayoutProps {
  children: ReactNode;
}

export default function ResponsiveLayout({ children }: ResponsiveLayoutProps) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black">
      <style dangerouslySetInnerHTML={{__html: `
        /* Base responsive fixes */
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          overflow-x: hidden;
        }

        /* Desktop and large screens (default) */
        [data-name="landing Page"] {
          width: 100% !important;
          max-width: 100vw !important;
        }

        [data-name="Intro Section"] {
          width: 100% !important;
          max-width: 100vw !important;
          height: auto !important;
          min-height: 890px;
        }

        /* Tablet and below (1279px and down) */
        @media (max-width: 1279px) {
          [data-name="Intro Section"] {
            min-height: 100vh;
            padding-bottom: 3rem;
          }

          [data-name="Background Shape"] {
            width: 100% !important;
            left: 0 !important;
          }

          [data-name="Text Group Vertical"] {
            width: 90% !important;
            max-width: 780px;
            left: 50% !important;
            transform: translateX(-50%);
            padding: 0 1.5rem;
            top: clamp(100px, 15vh, 162px) !important;
          }

          [data-name="Text Group Vertical"] span,
          [data-name="Text Group Vertical"] > div > div > p {
            font-size: clamp(2.5rem, 6vw, 68px) !important;
            line-height: 1.15 !important;
          }

          [data-name="Text Group Vertical"] p[class*="w-\\[720px\\]"] {
            width: 100% !important;
            max-width: 720px;
            font-size: clamp(1rem, 2.5vw, 20px) !important;
          }

          [data-name="Marketting/Input field"] {
            width: 100% !important;
            max-width: 480px;
            height: auto !important;
            min-height: 68px;
            padding: 1rem 1.5rem !important;
          }

          [data-name="Button"] {
            width: 100% !important;
            max-width: 280px;
          }

          [data-name="Slide 4:3 - 3"] {
            width: 90% !important;
            max-width: 1009px;
            transform: translateX(-50%) scale(0.85);
            bottom: -10px !important;
          }

          [data-name="Header"] {
            width: 95% !important;
            max-width: 1120px;
            padding: 0.75rem 1.5rem !important;
          }

          [data-name="Product Launch Video"] > div,
          [data-name="Product Launch Video"] img {
            width: 100% !important;
            height: auto !important;
          }
        }

        /* Mobile landscape and tablets (768px - 1024px) */
        @media (max-width: 1024px) {
          [data-name="Intro Section"] {
            min-height: 100vh;
          }

          [data-name="Slide 4:3 - 3"] {
            transform: translateX(-50%) scale(0.7);
            bottom: 0 !important;
          }
        }

        /* Mobile portrait and small tablets (768px and down) */
        @media (max-width: 768px) {
          [data-name="Text Group Vertical"] {
            width: 95% !important;
            top: clamp(80px, 12vh, 120px) !important;
            padding: 0 1rem;
            gap: 2rem !important;
          }

          [data-name="Text Group Vertical"] span,
          [data-name="Text Group Vertical"] > div > div > p {
            font-size: clamp(2rem, 8vw, 68px) !important;
            line-height: 1.1 !important;
          }

          [data-name="Text Group Vertical"] p[class*="w-\\[720px\\]"] {
            font-size: clamp(0.95rem, 4vw, 20px) !important;
            line-height: 1.4 !important;
          }

          [data-name="Intro Section"] {
            min-height: 100vh;
            padding-bottom: 2rem;
          }

          [data-name="Slide 4:3 - 3"] {
            width: 95% !important;
            transform: translateX(-50%) scale(0.6);
            bottom: 10px !important;
          }

          [data-name="Header"] {
            width: 95% !important;
            flex-direction: column !important;
            gap: 0.75rem;
            padding: 0.75rem 1rem !important;
            top: 1rem !important;
          }

          [data-name="Marketting/Input field"] {
            max-width: 100%;
            padding: 0.875rem 1.25rem !important;
          }

          [data-name="Marketting/Input field"] p,
          [data-name="Marketting/Input field"] input {
            font-size: 16px !important;
          }

          [data-name="Button"] {
            max-width: 100%;
            min-width: 160px;
            height: 52px !important;
          }

          .grid-cols-\\[max-content\\] {
            width: 100% !important;
            padding: 0 1rem;
          }

          .grid-cols-\\[max-content\\] > div {
            width: 100% !important;
          }
        }

        /* Small mobile (480px and down) */
        @media (max-width: 480px) {
          [data-name="Text Group Vertical"] {
            top: clamp(60px, 10vh, 100px) !important;
            gap: 1.5rem !important;
          }

          [data-name="Text Group Vertical"] span,
          [data-name="Text Group Vertical"] > div > div > p {
            font-size: clamp(1.75rem, 10vw, 68px) !important;
            line-height: 1.1 !important;
          }

          [data-name="Text Group Vertical"] p[class*="w-\\[720px\\]"] {
            font-size: clamp(0.875rem, 4.5vw, 20px) !important;
            padding: 0 0.5rem;
          }

          [data-name="Slide 4:3 - 3"] {
            width: 100% !important;
            transform: translateX(-50%) scale(0.5);
            bottom: 20px !important;
          }

          [data-name="Marketting/Input field"] {
            padding: 0.75rem 1rem !important;
            height: auto !important;
            min-height: 56px;
          }

          [data-name="Marketting/Input field"] p {
            font-size: 14px !important;
          }

          [data-name="Button"] {
            height: 48px !important;
          }

          [data-name="Button"] p {
            font-size: 14px !important;
          }

          [data-name="Header"] {
            padding: 0.625rem 0.875rem !important;
            gap: 0.5rem;
          }
        }

        /* Extra small mobile (375px and down) */
        @media (max-width: 375px) {
          [data-name="Text Group Vertical"] span,
          [data-name="Text Group Vertical"] > div > div > p {
            font-size: clamp(1.5rem, 11vw, 68px) !important;
          }

          [data-name="Slide 4:3 - 3"] {
            transform: translateX(-50%) scale(0.4);
          }

          [data-name="Marketting/Input field"] {
            padding: 0.75rem 1rem !important;
          }
        }

        /* Touch device optimizations */
        @media (hover: none) and (pointer: coarse) {
          [data-name="Button"] {
            min-height: 48px !important;
          }

          [data-name="Marketting/Input field"] input {
            font-size: 16px !important; /* Prevents zoom on iOS */
          }
        }

        /* Landscape mobile optimization */
        @media (max-height: 500px) and (orientation: landscape) {
          [data-name="Intro Section"] {
            min-height: auto !important;
            padding-bottom: 1rem;
          }

          [data-name="Text Group Vertical"] {
            top: 60px !important;
            gap: 1rem !important;
          }

          [data-name="Slide 4:3 - 3"] {
            display: none;
          }
        }
      `}} />
      <div className="w-full max-w-[1920px] mx-auto">
        {children}
      </div>
    </div>
  );
}
