import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { termsDocument } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms that cover your use of the Veda website and app — short, readable and free of legal fog.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      document={termsDocument}
      other={{
        href: "/privacy",
        eyebrow: "Privacy Policy",
        label: "Read the policy",
        description:
          "See exactly what Veda does — and does not — do with your data on this site and in the app.",
      }}
    />
  );
}
