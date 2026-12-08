import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Private Label | BNK Rice Exports",
};

export default function PrivateLabelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
