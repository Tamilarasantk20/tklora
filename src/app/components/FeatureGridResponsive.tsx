export default function FeatureGridResponsive() {
  return (
    <style dangerouslySetInnerHTML={{__html: `
      /* Feature Grid Responsive Styles */

      /* Mobile-first base styles */
      [data-name="Feature Highlight"] {
        max-width: 100vw;
        overflow-x: hidden;
      }

      /* Reordered grid: Lora(full) | Mark+Sophie | Clara+Theo+Steve(full) | Sarah+Elena | Nick(full) */
      @media (min-width: 768px) {
        [data-name="Feature Highlight"][data-reordered="true"] {
          grid-template-rows: fit-content(100%) minmax(0,1fr) fit-content(100%) minmax(0,1fr) fit-content(100%) !important;
        }
      }

      /* Feature cards responsive */
      [data-name="Feature Image Large"],
      [data-name="Feature Highlight"] > div[class*="col-"] {
        width: 100% !important;
        max-width: 100%;
        min-height: 400px;
      }

      /* Mobile (< 768px) */
      @media (max-width: 767px) {
        /* Grid items stack vertically */
        [data-name="Feature Highlight"] > div {
          grid-column: 1 / -1 !important;
          margin: 0 auto;
          max-width: 100%;
        }

        /* Feature cards */
        [data-name="Feature Image Large"],
        [data-name="Feature Highlight"] div[class*="col-"] {
          height: auto !important;
          min-height: 360px;
          max-height: none;
        }

        /* Feature text groups */
        [data-name="Feature Text Group"] {
          left: 1.5rem !important;
          right: 1.5rem !important;
          top: 1.5rem !important;
          width: calc(100% - 3rem) !important;
          max-width: calc(100% - 3rem);
        }

        [data-name="Feature Text Group"] > div[data-name="Text Group Vertical"] {
          width: 100% !important;
          max-width: 100%;
        }

        /* Badge */
        [data-name="Badge/M"] {
          font-size: 12px !important;
          padding: 6px 12px !important;
        }

        /* Headings in feature cards */
        [data-name="Text Group Vertical"] p[class*="text-[32px]"] {
          font-size: clamp(1.25rem, 5vw, 2rem) !important;
          line-height: 1.3 !important;
          white-space: normal !important;
        }

        /* Descriptions */
        [data-name="Text Group Vertical"] p[class*="text-[16px]"],
        [data-name="Text Group Vertical"] p[class*="text-[18px]"] {
          font-size: clamp(0.875rem, 3.5vw, 1rem) !important;
          line-height: 1.4 !important;
          white-space: normal !important;
        }

        /* Learn more buttons */
        [data-name="Learn More Container"] {
          padding: 10px 20px !important;
        }

        [data-name="Learn More Container"] p {
          font-size: 14px !important;
        }

        /* Character images - scale and position */
        [data-name="Feature Image Small"],
        [data-name*="Banner Image"],
        [data-name*="Gemini"],
        [data-name*="Object"],
        [data-name*="image"] {
          transform: scale(0.8) !important;
          transform-origin: bottom right;
        }

        /* Character names */
        p[class*="font-['Kalam"] {
          font-size: 1.25rem !important;
          bottom: 1rem !important;
        }

        /* Frame container for bottom row */
        [data-name="Feature Highlight"] > div[class*="col-[1/span_2]"] {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          height: auto !important;
        }

        [data-name="Feature Highlight"] > div[class*="col-[1/span_2]"] > div {
          flex: none;
          width: 100% !important;
          height: 400px !important;
          min-height: 400px;
        }

        /* Specific height adjustments */
        [data-name="Feature Highlight"] div[class*="h-[360px]"] {
          height: auto !important;
          min-height: 320px;
        }

        [data-name="Feature Highlight"] div[class*="h-[530px]"] {
          height: auto !important;
          min-height: 400px;
        }
      }

      /* Small mobile (< 480px) */
      @media (max-width: 479px) {
        [data-name="Feature Text Group"] {
          left: 1rem !important;
          right: 1rem !important;
          top: 1rem !important;
          width: calc(100% - 2rem) !important;
          gap: 1.5rem !important;
        }

        [data-name="Text Group Vertical"] {
          gap: 0.75rem !important;
        }

        [data-name="Text Group Vertical"] p[class*="text-[32px]"] {
          font-size: clamp(1.125rem, 6vw, 1.75rem) !important;
        }

        [data-name="Text Group Vertical"] p[class*="text-[16px]"],
        [data-name="Text Group Vertical"] p[class*="text-[18px]"] {
          font-size: 0.875rem !important;
        }

        /* Character images smaller on very small screens */
        [data-name="Feature Image Small"],
        [data-name*="Banner Image"],
        [data-name*="image"] {
          transform: scale(0.65) !important;
        }

        p[class*="font-['Kalam"] {
          font-size: 1.125rem !important;
        }
      }

      /* Tablet (768px - 1023px) */
      @media (min-width: 768px) and (max-width: 1023px) {
        [data-name="Feature Text Group"] {
          left: 2rem !important;
          top: 2rem !important;
          width: 60% !important;
          max-width: 420px;
        }

        [data-name="Feature Highlight"] div[class*="h-[360px]"] {
          height: 320px !important;
        }

        [data-name="Feature Highlight"] div[class*="h-[530px]"] {
          height: 460px !important;
        }

        [data-name="Text Group Vertical"] p[class*="text-[32px]"] {
          font-size: 1.75rem !important;
        }
      }

      /* Desktop (1024px - 1279px) */
      @media (min-width: 1024px) and (max-width: 1279px) {
        [data-name="Feature Text Group"] {
          left: 2.5rem !important;
          top: 2.5rem !important;
        }

        [data-name="Feature Highlight"] div[class*="h-[360px]"] {
          height: 340px !important;
        }

        [data-name="Feature Highlight"] div[class*="h-[530px]"] {
          height: 500px !important;
        }
      }

      /* Large Desktop (1280px+) - Pixel Perfect */
      @media (min-width: 1280px) {
        /* Original design specifications */
        [data-name="Feature Highlight"] div[class*="h-[360px]"] {
          height: 360px !important;
        }

        [data-name="Feature Highlight"] div[class*="h-[530px]"] {
          height: 530px !important;
        }
      }

      /* Prevent horizontal scroll */
      [data-name="Feature Highlight"],
      [data-name="Feature Highlight"] * {
        max-width: 100%;
      }

      /* Ensure images don't overflow */
      [data-name="Feature Image Large"] img,
      [data-name="Feature Highlight"] img {
        max-width: none;
      }

      /* Smooth transitions */
      [data-name="Feature Text Group"],
      [data-name="Learn More Container"] {
        transition: all 0.3s ease;
      }

      /* Hover effects for learn more buttons */
      [data-name="Learn More Container"]:hover {
        transform: scale(1.05);
        cursor: pointer;
      }
    `}} />
  );
}
