import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/utils/seo";
import { publishersData } from "@/data/publishers";

export const metadata: Metadata = genMeta({
  title: "For Publishers",
  description: publishersData.intro.description,
});

export default function PublishersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

