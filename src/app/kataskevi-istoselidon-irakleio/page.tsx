import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("webIraklio");

export default function Page() {
  return <LandingPage pageKey="webIraklio" />;
}
