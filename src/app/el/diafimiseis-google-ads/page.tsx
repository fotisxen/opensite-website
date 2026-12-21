import GuidePage, { guideMetadata } from "@/components/greek/GuidePage";
import { getGuide } from "@/lib/guides";

const guide = getGuide("diafimiseis-google-ads")!;

export const metadata = guideMetadata(guide);

export default function Page() {
  return <GuidePage guide={guide} />;
}
