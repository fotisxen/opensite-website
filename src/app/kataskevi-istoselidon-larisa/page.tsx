import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("webLarisa");

export default function Page() {
  return <LandingPage pageKey="webLarisa" />;
}
