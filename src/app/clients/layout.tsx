import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/utils/seo";
import { clientsData } from "@/data/clients";

export const metadata: Metadata = genMeta({
  title: "For Clients",
  description: clientsData.solution.description,
});

export default function ClientsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

