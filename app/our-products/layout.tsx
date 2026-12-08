import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products | BNK Rice Exports",
};

export default function OurProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
