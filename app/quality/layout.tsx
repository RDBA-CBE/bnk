import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quality Assurance | BNK Rice Exports",
};

export default function QualityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
