import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { privacyDocument } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Veda approaches privacy on this website and in the app: no trackers, local-first storage and plain-language answers.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      document={privacyDocument}
      other={{
        href: "/terms",
        eyebrow: "Terms of Use",
        label: "Read the terms",
        description:
          "The clear rules for using the Veda website and app, written without the legal fog.",
      }}
    />
  );
}
