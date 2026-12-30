import LandingPage, { landingMetadata } from "@/components/landing/LandingPage";

export const metadata = landingMetadata("webAthina");

export default function Page() {
  return <LandingPage pageKey="webAthina" />;
}
