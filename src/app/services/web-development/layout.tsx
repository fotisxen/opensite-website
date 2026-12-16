import type { Metadata } from "next";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Web Development",
  description:
    "Production-grade websites, e-shops and web applications: fast, responsive, secure, integrated with your APIs and CMS, and built to convert.",
  alternates: { canonical: "https://opensite.gr/services/web-development/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
