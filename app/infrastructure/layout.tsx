import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Infrastructure | BNK Rice Exports",
};

export default function InfrastructureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
