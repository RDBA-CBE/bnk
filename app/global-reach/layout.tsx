import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Global Reach | BNK Rice Exports",
};

export default function GlobalReachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
