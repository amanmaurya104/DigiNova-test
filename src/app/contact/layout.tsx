import { Metadata } from "next";
import { generateMetadata as genMeta } from "@/utils/seo";

export const metadata: Metadata = genMeta({
  title: "Contact",
  description: "Get in touch with us for publisher applications or client inquiries.",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

