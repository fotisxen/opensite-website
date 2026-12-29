import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("webPatra");

export default function Page() {
  return <LandingPage pageKey="webPatra" />;
}
