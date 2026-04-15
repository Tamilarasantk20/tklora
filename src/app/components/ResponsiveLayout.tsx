import { ReactNode } from "react";

interface ResponsiveLayoutProps {
  children: ReactNode;
}

export default function ResponsiveLayout({ children }: ResponsiveLayoutProps) {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-black">
      <style dangerouslySetInnerHTML={{__html: `
        *, *::before, *::after { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { overflow-x: hidden; margin: 0; }

        /* ─── GLOBAL PAGE WIDTH ─── */
        [data-name="landing Page"] {
          width: 100% !important;
          max-width: 100vw !important;
          overflow-x: hidden !important;
        }

        /* Frame33 — the 1280px fixed root wrapper */
        [data-name="landing Page"] > div:first-child {
          width: 100% !important;
          max-width: 100% !important;
        }

        /* ProductLaunchVideoSection — 1280px fixed */
        [data-name="Product Launch Video Section"] {
          width: 100% !important;
          max-width: 100% !important;
        }

        /* ─── HEADER ─── */
        [data-name="Header"] {
          width: calc(100% - 48px) !important;
          max-width: 1120px !important;
        }

        /* ─── INTRO / HERO SECTION ─── */
        [data-name="Intro Section"] {
          width: 100% !important;
          max-width: 100vw !important;
          min-height: 890px;
          height: auto !important;
        }
        [data-name="Background Shape"] {
          width: 100% !important;
          left: 0 !important;
          right: 0 !important;
        }

        /* Hero text block (absolute centred) */
        [data-name="Intro Section"] > [data-name="Text Group Vertical"] {
          width: min(780px, calc(100% - 40px)) !important;
          left: 50% !important;
          transform: translateX(-50%) !important;
          top: 140px !important;
        }
        /* Hero headline font scale */
        [data-name="Intro Section"] [data-name="Text Group Vertical"] span,
        [data-name="Intro Section"] [data-name="Text Group Vertical"] > div > div p {
          font-size: clamp(2.25rem, 5.5vw, 68px) !important;
          line-height: 1.15 !important;
        }
        /* Hero sub-text fixed width */
        [data-name="Intro Section"] p.w-\\[720px\\],
        [data-name="Intro Section"] [data-name="Text Group Vertical"] p[class*="w-[720px]"] {
          width: 100% !important;
          max-width: 720px !important;
          font-size: clamp(1rem, 2.5vw, 20px) !important;
        }
        /* Email input wrapper */
        [data-name="Intro Section"] > [data-name="Text Group Vertical"] > div[class*="max-w-[480px]"] {
          width: 100% !important;
          max-width: 480px !important;
        }

        /* Character images slide */
        [data-name="Slide 4:3 - 3"] {
          width: min(1009px, 100%) !important;
          transform: translateX(-50%) !important;
        }

        /* ─── PRODUCT LAUNCH VIDEO SECTION ─── */
        /* White rounded top section */
        [data-name="Product Launch Video Section"] > div:first-child {
          width: 100% !important;
          padding-left: clamp(16px, 5vw, 80px) !important;
          padding-right: clamp(16px, 5vw, 80px) !important;
        }

        /* Video frame */
        [data-name="Product Launch Video"] {
          width: 100% !important;
        }
        [data-name="Product Launch Video"] > div,
        [data-name="Product Launch Video"] > div > div {
          width: 100% !important;
          height: auto !important;
          aspect-ratio: 1115 / 617 !important;
        }
        [data-name="Product Launch Video"] img {
          width: 100% !important;
          height: 100% !important;
        }

        /* Section title fixed widths */
        [data-name="Cotnet"] p.w-\\[550px\\],
        [data-name="Cotnet"] p[class*="w-[550px]"],
        [data-name="Cotnet"] p[class*="w-[516px]"],
        [data-name="Cotnet"] {
          width: 100% !important;
          max-width: 600px !important;
        }

        /* AI employees headline */
        [data-name="Main Content"] p[class*="w-[796px]"] {
          width: 100% !important;
          max-width: 796px !important;
        }

        /* ─── FEATURE HIGHLIGHT GRID ─── */
        [data-name="Feature Highlight"][class*="h-[2576px]"] {
          height: auto !important;
        }

        /* FeatureTextGroup wide card */
        [data-name="Feature Text Group"][class*="w-[578px]"] {
          width: calc(100% - 80px) !important;
          max-width: 578px !important;
        }
        /* FeatureTextGroup narrow cards */
        [data-name="Feature Text Group"][class*="w-[420px]"],
        [data-name="Feature Text Group"][class*="w-[240px]"] {
          width: calc(100% - 80px) !important;
          max-width: 420px !important;
        }

        /* Wide text in analyst card */
        [data-name="Text Group Vertical"][class*="w-[732px]"] {
          width: 100% !important;
          max-width: 100% !important;
        }

        /* Lora name label on wide card */
        [data-name="Feature Highlight"] p[class*="left-[780px]"] {
          left: auto !important;
          right: 340px !important;
        }

        /* ─── "HOW IT WORKS" SECTION ─── */
        [data-name="App"][class*="h-[913px]"] {
          height: auto !important;
        }
        [data-name="App"] > div > div[class*="px-[80px]"] {
          padding-left: clamp(16px, 5vw, 80px) !important;
          padding-right: clamp(16px, 5vw, 80px) !important;
        }
        /* Cards row → wrap */
        [data-name="App"] [class*="flex-row"][class*="gap-[24px]"] {
          flex-wrap: wrap !important;
          justify-content: center !important;
        }
        /* Individual "How it Works" cards */
        [data-name="Container"][class*="w-[357px]"] {
          width: 100% !important;
          max-width: 380px !important;
          height: auto !important;
        }

        /* "How it Works" section title */
        [data-name="App"] [class*="w-[520px]"] {
          width: 100% !important;
          max-width: 520px !important;
          text-align: center !important;
        }

        /* ─── INTEGRATIONS SECTION ─── */
        /* Scale the icon rows to fit smaller screens */
        [data-name="Container"][class*="w-[856px]"],
        [data-name="Container"][class*="w-[776px]"],
        [data-name="Container"][class*="w-[696px]"] {
          transform-origin: left center !important;
        }

        /* Integration section title */
        [data-name="Container"][class*="w-[520px]"] {
          width: 100% !important;
          max-width: 520px !important;
        }

        /* Integrations title text */
        [data-name="Frame32"] p[class*="whitespace-nowrap"] {
          white-space: normal !important;
        }

        /* ─── PRICING & FAQ SECTIONS ─── */
        /* Pricing cards — already flex-wrap from source edit, ensure min-width */
        [data-name="PricingCard"][class*="w-[282px]"] {
          min-width: 240px !important;
          flex-shrink: 1 !important;
        }
        /* Comparison table cells — allow text wrap on small screens */
        [data-name="Price and FAQ"] [class*="whitespace-nowrap"] {
          white-space: normal !important;
        }
        /* Customer card */
        [data-name="Container"][class*="bg-white"][class*="rounded-[32px]"] {
          height: auto !important;
        }

        /* ─── FOOTER ─── */
        [data-name="Footer"] [class*="h-[376px]"] {
          height: auto !important;
        }
        /* Footer logo / wordmark — fluid type handled in source; ensure no clip */
        [data-name="Footer wordmark"] {
          max-width: 100% !important;
        }
        [data-name="Footer wordmark"] p {
          white-space: normal !important;
        }

        /* Footer link columns — full width on small screens */
        [data-name="Footer links"] {
          width: 100% !important;
          max-width: min(1200px, 100%) !important;
          margin-left: auto !important;
          margin-right: auto !important;
          padding-left: clamp(16px, 4vw, 24px) !important;
          padding-right: clamp(16px, 4vw, 24px) !important;
        }

        /* ─── FRAME33 (main wrapper) ─── */
        [data-name="Frame33"],
        [data-name="Frame14"] {
          width: 100% !important;
        }

        /* ─────────────────────────────────────────────
           BREAKPOINT: TABLET (≤ 1024px)
        ───────────────────────────────────────────── */
        @media (max-width: 1024px) {
          [data-name="Product Launch Video Section"] > div:first-child {
            gap: 48px !important;
          }
          [data-name="Feature Image Large"][class*="h-[530px]"] {
            height: 480px !important;
          }
          [data-name="Feature Highlight"][class*="col-[1/span_2]"][class*="h-[360px]"] {
            height: auto !important;
            min-height: 320px !important;
          }
        }

        /* ─────────────────────────────────────────────
           BREAKPOINT: SMALL TABLET / LARGE MOBILE (≤ 768px)
        ───────────────────────────────────────────── */
        @media (max-width: 768px) {
          /* Header */
          [data-name="Header"] {
            width: calc(100% - 32px) !important;
            top: 16px !important;
          }
          [data-name="Header"] > div:first-child {
            flex-wrap: wrap !important;
          }

          /* Hero text */
          [data-name="Intro Section"] > [data-name="Text Group Vertical"] {
            top: 100px !important;
          }
          [data-name="Intro Section"] [data-name="Text Group Vertical"] span,
          [data-name="Intro Section"] [data-name="Text Group Vertical"] > div > div p {
            font-size: clamp(2rem, 9vw, 52px) !important;
            line-height: 1.1 !important;
          }

          /* Hero slide — scale down */
          [data-name="Slide 4:3 - 3"] {
            transform: translateX(-50%) scale(0.65) !important;
            transform-origin: bottom center !important;
          }

          /* Intro section needs enough height for scaled slide */
          [data-name="Intro Section"] {
            min-height: 750px !important;
          }

          /* Section paddings */
          [data-name="Product Launch Video Section"] > div:first-child {
            padding-left: 20px !important;
            padding-right: 20px !important;
            padding-top: 60px !important;
            padding-bottom: 60px !important;
            gap: 40px !important;
          }
          [data-name="Main Content"] {
            padding-top: 60px !important;
            padding-bottom: 60px !important;
            gap: 48px !important;
          }

          /* Feature grid: stack single column */
          [data-name="Feature Highlight"] > div[class*="grid"] {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
            gap: 16px !important;
            padding: 0 16px !important;
          }
          [data-name="Feature Image Large"],
          [data-name="Feature Highlight"][class*="col-[1/span_2]"] {
            grid-column: 1 !important;
            height: auto !important;
            min-height: 380px !important;
          }
          [data-name="Feature Highlight"][class*="col-[1/span_2]"][class*="h-[360px]"] {
            min-height: 340px !important;
          }
          /* Row with 3 mini-cards */
          [data-name="Frame27"],
          div[class*="col-[1/span_2]"][class*="flex"][class*="flex-wrap"] {
            grid-column: 1 !important;
            height: auto !important;
            flex-direction: column !important;
            gap: 16px !important;
          }
          [data-name="Feature Highlight"][class*="backdrop-blur"],
          [data-name="Feature Image Large"][class*="flex-[1_0_0]"] {
            flex: none !important;
            width: 100% !important;
            min-height: 380px !important;
          }

          /* Feature text group position */
          [data-name="Feature Text Group"] {
            position: absolute !important;
            left: 24px !important;
            top: 24px !important;
            right: 24px !important;
            width: calc(100% - 48px) !important;
          }
          [data-name="Feature Text Group"][class*="-translate-y-1/2"] {
            top: 24px !important;
            transform: none !important;
          }

          /* Feature card character images — keep but clip */
          [data-name="Feature Image Small"],
          [data-name*="Banner Image Side Right"],
          [data-name*="Object"],
          [data-name*="image 168"],
          [data-name*="Gemini_Generated_Image"] {
            opacity: 0.7 !important;
          }

          /* Feature headings */
          [data-name="Feature Text Group"] p[class*="text-[32px]"] {
            font-size: 1.5rem !important;
            line-height: 1.3 !important;
            white-space: normal !important;
          }
          [data-name="Feature Text Group"] p[class*="text-[16px]"],
          [data-name="Feature Text Group"] p[class*="text-[18px]"] {
            font-size: 0.9375rem !important;
            white-space: normal !important;
          }

          /* Ask AI section */
          [data-name="Frame15"] [data-name="Container"] {
            flex-direction: column !important;
            align-items: stretch !important;
          }

          /* How it Works section */
          [data-name="App"][class*="h-[913px]"] {
            height: auto !important;
            padding-bottom: 48px !important;
          }
          [data-name="App"] > div > div[class*="px-[80px]"] {
            padding-left: 20px !important;
            padding-right: 20px !important;
            gap: 40px !important;
          }
          [data-name="App"] div[class*="gap-[24px]"] {
            flex-direction: column !important;
            align-items: center !important;
          }
          [data-name="Container"][class*="w-[357px]"] {
            max-width: 100% !important;
          }

          /* Frame28 / HOW IT WORKS label */
          [data-name="Frame28"] {
            width: 100% !important;
            padding: 0 16px !important;
          }
          [class*="w-[520px]"] {
            width: 100% !important;
            max-width: 520px !important;
          }

          /* Integrations — scale icon rows to fit */
          [data-name="Container"][class*="w-[856px]"] {
            transform: scaleX(calc(min(100vw - 32px, 856px) / 856)) !important;
          }
          [data-name="Container"][class*="w-[776px]"] {
            transform: scaleX(calc(min(100vw - 32px, 776px) / 776)) !important;
          }
          [data-name="Container"][class*="w-[696px]"] {
            transform: scaleX(calc(min(100vw - 32px, 696px) / 696)) !important;
          }

          /* Cotnet sections */
          [data-name="Cotnet"] {
            padding: 0 16px !important;
          }
          [data-name="Cotnet"] p {
            width: 100% !important;
            white-space: normal !important;
          }

          /* Pricing cards — single column on mobile */
          [data-name="PricingCard"],
          div[data-name="PricingCard"] {
            width: 100% !important;
            max-width: 320px !important;
          }

          /* Pricing comparison table — handled in source (overflow-x-auto + min-w-[560px]) */

          /* Customer section */
          [data-name="Container"][class*="rounded-[32px]"] {
            flex-direction: column !important;
          }
          [data-name="PhoneCard"] {
            width: 100% !important;
            max-width: 100% !important;
            height: 200px !important;
            border-radius: 20px 20px 0 0 !important;
          }

          /* Footer columns — wrap on mobile */
          [data-name="Footer"] [class*="flex-wrap"] {
            flex-direction: column !important;
          }
          [data-name="Footer"] [class*="flex-[1_0_0]"] {
            min-width: 140px !important;
          }
        }

        /* ─────────────────────────────────────────────
           BREAKPOINT: MOBILE (≤ 480px)
        ───────────────────────────────────────────── */
        @media (max-width: 480px) {
          [data-name="Header"] {
            width: calc(100% - 24px) !important;
            top: 12px !important;
            padding: 8px 16px !important;
          }
          /* Stack nav items */
          [data-name="Header"] > div:first-child {
            gap: 8px !important;
          }

          [data-name="Intro Section"] > [data-name="Text Group Vertical"] {
            top: 80px !important;
            width: calc(100% - 32px) !important;
          }
          [data-name="Intro Section"] [data-name="Text Group Vertical"] span,
          [data-name="Intro Section"] [data-name="Text Group Vertical"] > div > div p {
            font-size: clamp(1.75rem, 10vw, 44px) !important;
          }
          [data-name="Intro Section"] p[class*="text-[20px]"] {
            font-size: 0.9375rem !important;
          }

          /* Slide hidden at very small screens — too complex to scale */
          [data-name="Slide 4:3 - 3"] {
            transform: translateX(-50%) scale(0.45) !important;
          }
          [data-name="Intro Section"] {
            min-height: 650px !important;
          }

          /* Feature Text Group */
          [data-name="Feature Text Group"] {
            left: 16px !important;
            right: 16px !important;
            top: 16px !important;
            width: calc(100% - 32px) !important;
          }
          [data-name="Feature Text Group"] p[class*="text-[32px]"] {
            font-size: 1.25rem !important;
          }

          /* Padding resets */
          [data-name="Product Launch Video Section"] > div:first-child {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
          [data-name="App"] > div > div[class*="px-[80px]"] {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }

          /* Main content */
          [data-name="Main Content"] {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
        }

        /* ─────────────────────────────────────────────
           LANDSCAPE MOBILE
        ───────────────────────────────────────────── */
        @media (max-height: 500px) and (orientation: landscape) {
          [data-name="Intro Section"] {
            min-height: auto !important;
            padding-bottom: 2rem !important;
          }
          [data-name="Intro Section"] > [data-name="Text Group Vertical"] {
            top: 60px !important;
          }
          [data-name="Slide 4:3 - 3"] {
            display: none !important;
          }
        }

        /* ─────────────────────────────────────────────
           TOUCH DEVICES — min tap target
        ───────────────────────────────────────────── */
        @media (hover: none) and (pointer: coarse) {
          [data-name="Button"],
          [data-name="Learn More Container"],
          [data-name="Frame10"],
          [data-name="Frame4"] {
            min-height: 44px !important;
          }
          [data-name="Marketting/Input field"] input {
            font-size: 16px !important;
          }
        }
      `}} />
      <div className="w-full max-w-[1920px] mx-auto">
        {children}
      </div>
    </div>
  );
}
