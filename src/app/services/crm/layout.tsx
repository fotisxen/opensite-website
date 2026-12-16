import type { Metadata } from "next";

// The page is a client component, so its metadata lives here.
export const metadata: Metadata = {
  title: "CRM Setup & Integration",
  description:
    "CRMs set up and integrated around how your team actually sells: organized pipelines, integrations, workflow automation and reporting dashboards.",
  alternates: { canonical: "https://opensite.gr/services/crm/" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
