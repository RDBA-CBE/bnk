import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | BNK Rice Exports",
  description:
    "Connect with BNK Foods for bulk supply, private label, distributorship and export enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
