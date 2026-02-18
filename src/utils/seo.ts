import { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
}

export const generateMetadata = ({
  title,
  description,
  image,
  noIndex = false,
}: SEOProps): Metadata => {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.name;

  return {
    title: fullTitle,
    description: description || siteConfig.description,
    openGraph: {
      title: fullTitle,
      description: description || siteConfig.description,
      url: siteConfig.url,
      siteName: siteConfig.name,
      images: [
        {
          url: image || siteConfig.ogImage,
          width: 1200,
          height: 630,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: description || siteConfig.description,
      images: [image || siteConfig.ogImage],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
};

