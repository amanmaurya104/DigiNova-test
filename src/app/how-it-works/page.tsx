import { Timeline } from "@/components/sections/Timeline";
import { CTASection } from "@/components/sections/CTASection";
import { howItWorksData } from "@/data/howItWorks";
import { generateMetadata } from "@/utils/seo";

export const metadata = generateMetadata({
  title: "How It Works",
  description: howItWorksData.subtitle,
});

export default function HowItWorksPage() {
  return (
    <>
      <Timeline
        title={howItWorksData.title}
        subtitle={howItWorksData.subtitle}
        steps={howItWorksData.steps}
      />
      <CTASection
        title="Ready to Get Started?"
        description="Join our network and experience seamless app publishing."
        primaryCTA={{
          text: "Contact Us",
          href: "/contact",
        }}
      />
    </>
  );
}

