import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story | BNK Rice Exports",
};

export default function OurStoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
