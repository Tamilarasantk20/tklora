import type { IconType } from "react-icons";
import {
  FaFacebook,
  FaGoogle,
  FaHubspot,
  FaInstagram,
  FaLinkedin,
  FaMailchimp,
  FaMeta,
  FaPinterest,
  FaReddit,
  FaShopify,
  FaStripe,
  FaThreads,
  FaTiktok,
  FaWebflow,
  FaWix,
  FaWordpress,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import {
  SiGmail,
  SiGoogleanalytics,
  SiGoogledrive,
  SiGoogleads,
  SiNotion,
  SiSemrush,
  SiWoocommerce,
  SiZapier,
} from "react-icons/si";
import { TbBrandGoogleAnalytics } from "react-icons/tb";

export type BrandItem = {
  id: string;
  name: string;
  bg: string;
  Icon: IconType;
  /** Multicolor / light icon treatment */
  iconMode?: "default" | "onLight";
};

/** Figma card 2 — row1: FB, IG, LI, Meta, TT | row2: WP, X, YT, & More */
const appCardRow1: BrandItem[] = [
  { id: "fb", name: "Facebook", bg: "#1877F2", Icon: FaFacebook },
  { id: "ig", name: "Instagram", bg: "#E4405F", Icon: FaInstagram },
  { id: "li", name: "LinkedIn", bg: "#0A66C2", Icon: FaLinkedin },
  { id: "meta", name: "Meta", bg: "#0668E1", Icon: FaMeta },
  { id: "tt", name: "TikTok", bg: "#000000", Icon: FaTiktok },
];

const appCardRow2: BrandItem[] = [
  { id: "wp", name: "WordPress", bg: "#21759B", Icon: FaWordpress },
  { id: "x", name: "X", bg: "#000000", Icon: FaXTwitter },
  { id: "yt", name: "YouTube", bg: "#FF0000", Icon: FaYoutube },
];

/** Design Lora — row 1 (14) */
const integrationRow1: BrandItem[] = [
  { id: "i1-ig", name: "Instagram", bg: "#E4405F", Icon: FaInstagram },
  { id: "i1-tt", name: "TikTok", bg: "#000000", Icon: FaTiktok },
  { id: "i1-fb", name: "Facebook", bg: "#1877F2", Icon: FaFacebook },
  { id: "i1-yt", name: "YouTube", bg: "#FF0000", Icon: FaYoutube },
  { id: "i1-meta", name: "Meta", bg: "#0668E1", Icon: FaMeta },
  { id: "i1-x", name: "X", bg: "#000000", Icon: FaXTwitter },
  { id: "i1-wp", name: "WordPress", bg: "#21759B", Icon: FaWordpress },
  { id: "i1-li", name: "LinkedIn", bg: "#0A66C2", Icon: FaLinkedin },
  { id: "i1-pin", name: "Pinterest", bg: "#E60023", Icon: FaPinterest },
  { id: "i1-google", name: "Google", bg: "#FFFFFF", Icon: FaGoogle, iconMode: "onLight" },
  { id: "i1-threads", name: "Threads", bg: "#000000", Icon: FaThreads },
  { id: "i1-notion", name: "Notion", bg: "#000000", Icon: SiNotion },
  {
    id: "i1-ga",
    name: "Google Analytics",
    bg: "#F9AB00",
    Icon: TbBrandGoogleAnalytics,
  },
  { id: "i1-gmail", name: "Gmail", bg: "#FFFFFF", Icon: SiGmail, iconMode: "onLight" },
];

/** Design Lora — row 2 (13) + & More */
const integrationRow2: BrandItem[] = [
  { id: "i2-drive", name: "Google Drive", bg: "#4285F4", Icon: SiGoogledrive },
  { id: "i2-stripe", name: "Stripe", bg: "#635BFF", Icon: FaStripe },
  { id: "i2-zapier", name: "Zapier", bg: "#FF4A00", Icon: SiZapier },
  { id: "i2-shopify", name: "Shopify", bg: "#7AB55C", Icon: FaShopify },
  { id: "i2-webflow", name: "Webflow", bg: "#146EF5", Icon: FaWebflow },
  { id: "i2-hub", name: "HubSpot", bg: "#FF7A59", Icon: FaHubspot },
  { id: "i2-wix", name: "Wix", bg: "#000000", Icon: FaWix },
  { id: "i2-reddit", name: "Reddit", bg: "#FF4500", Icon: FaReddit },
  { id: "i2-gads", name: "Google Ads", bg: "#FFFFFF", Icon: SiGoogleads, iconMode: "onLight" },
  { id: "i2-mc", name: "Mailchimp", bg: "#241C15", Icon: FaMailchimp },
  { id: "i2-woo", name: "WooCommerce", bg: "#96588A", Icon: SiWoocommerce },
  { id: "i2-sem", name: "Semrush", bg: "#FF642D", Icon: SiSemrush },
  { id: "i2-webflow2", name: "Webflow", bg: "#4353FF", Icon: FaWebflow },
];

function BrandCircle({ item, size }: { item: BrandItem; size: "sm" | "lg" }) {
  const dim = size === "sm" ? 40 : 48;
  const iconPx = size === "sm" ? 20 : 24;
  const onLight = item.iconMode === "onLight";
  const snapchat = item.bg === "#FFFC00";
  return (
    <div
      className={`shrink-0 flex items-center justify-center rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.08)] ring-1 ring-black/10 ${
        onLight ? "text-[#1f2937]" : snapchat ? "text-[#000]" : "text-white"
      }`}
      style={{ width: dim, height: dim, backgroundColor: item.bg }}
      title={item.name}
      role="img"
      aria-label={item.name}
    >
      <item.Icon aria-hidden style={{ width: iconPx, height: iconPx }} />
    </div>
  );
}

/** “How it works” card 2 — two rows per Figma */
export function AppCardIntegrationGrid() {
  return (
    <div className="flex flex-col gap-3 items-center w-full max-w-[260px] mx-auto" data-name="AI Team integrations">
      <div className="grid grid-cols-5 gap-2 justify-items-center w-full">
        {appCardRow1.map((item) => (
          <BrandCircle key={item.id} item={item} size="sm" />
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2 justify-items-center w-full">
        {appCardRow2.map((item) => (
          <BrandCircle key={item.id} item={item} size="sm" />
        ))}
        <IntegrationMorePill size="sm" />
      </div>
    </div>
  );
}

export function IntegrationMorePill({ size = "lg" }: { size?: "sm" | "lg" }) {
  const cls =
    size === "sm"
      ? "min-h-10 px-3 text-[12px] rounded-[10px]"
      : "min-h-12 px-4 text-[13px] rounded-[12px]";
  return (
    <div
      className={`bg-[#e5e7eb] text-[#374151] font-['General_Sans:Medium',sans-serif] flex items-center justify-center shrink-0 font-medium ${cls}`}
      data-name="More"
    >
      {"& More"}
    </div>
  );
}

/** Design Lora — two rows × 14 slots (row 2 ends with & More) */
export function DesignLoraIntegrationStrips() {
  return (
    <div
      className="flex flex-col gap-5 md:gap-6 items-center w-full max-w-[1000px] mx-auto px-1"
      data-name="Integration strips"
    >
      <div className="flex flex-wrap justify-center gap-3 md:gap-[14px] w-full" data-name="Row 1">
        {integrationRow1.map((item) => (
          <BrandCircle key={item.id} item={item} size="lg" />
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-3 md:gap-[14px] w-full items-center" data-name="Row 2">
        {integrationRow2.map((item) => (
          <BrandCircle key={item.id} item={item} size="lg" />
        ))}
        <IntegrationMorePill size="lg" />
      </div>
    </div>
  );
}
