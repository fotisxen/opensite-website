"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { useEffect } from "react";
import { hasOwnFrame, isGreekPath } from "@/lib/routes";

const MainChrome = dynamic(() => import("@/components/MainChrome"));

// Greek pages (the /el/ site, the landing pages and the thank-you page) draw
// their own Greek menu and footer (see GreekFrame), and the English landing
// pages use EnglishLandingFrame, so the English main chrome must not render
// there. The main chrome is a separate chunk, so those
// pages also ship less JavaScript.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Keep <html lang> right when moving between Greek and English pages
  // without a full load (the first load is set by the script in layout.tsx).
  useEffect(() => {
    document.documentElement.lang = isGreekPath(pathname) ? "el" : "en";
  }, [pathname]);

  if (hasOwnFrame(pathname)) {
    return (
      <>
        <SmoothScroll />
        {children}
      </>
    );
  }

  return (
    <>
      <SmoothScroll />
      <MainChrome>{children}</MainChrome>
    </>
  );
}
