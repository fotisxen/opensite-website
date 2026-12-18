import BookACallPage from "@/components/pages/BookACallPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book A Call",
  description:
    "Book a free call with OpenSite. Tell us what you want the site to do and we answer within 24 hours.",
  alternates: { canonical: "https://opensite.gr/book-a-call/" },
};

export default function Page() {
  return <BookACallPage />;
}
