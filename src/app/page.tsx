import { HeroSection } from "@/components/sections/HeroSection";
import { FeatureWave } from "@/components/sections/FeatureWave";
import { CTASection } from "@/components/sections/CTASection";
import StackingCard from "@/components/ui/stacking-card";
import { homeData } from "@/data/home";
import { generateMetadata } from "@/utils/seo";

export const metadata = generateMetadata({
  title: "Home",
  description: homeData.hero.description,
});

export default function Home() {
  return (
    <>
      <HeroSection {...homeData.hero} />
      <FeatureWave features={homeData.features} />
      <StackingCard
        projects={homeData.googleConsoleAccounts}
        title="Our Google Play Console Accounts"
        subtitle="Explore our comprehensive suite of Google Console accounts, each optimized for different publishing needs and scale requirements."
      />
      <CTASection
        title="Ready to Get Started?"
        description="Join our network and scale your app publishing today."
        primaryCTA={{
          text: "For App Owners / Publishers",
          href: "/publishers",
        }}
        secondaryCTA={{
          text: "For Clients / Partners",
          href: "/clients",
        }}
      />
    </>
  );
}
