import { CTASection } from "@/app/_components/cta-section";
import { HeroSection } from "@/app/_components/hero-section";
import { HowItWorksSection } from "@/app/_components/how-it-works-section";
import { ProductSection } from "@/app/_components/product-section";
import { SectionComponent } from "@/app/_components/section-component";
import { WhoItsFor } from "@/app/_components/who-its-for";
import { SiteFooter } from "@/components/site-footer";
import { Separator } from "@/components/ui/separator";
import { pricing, product, howItWorks } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhoItsFor />
      <SectionComponent data={product} id="product" />
      <ProductSection />
      <Separator />
      <SectionComponent data={howItWorks} id="how-it-works" />
      <HowItWorksSection />
      <Separator />
      <SectionComponent data={pricing} id="pricing" />
      <CTASection />
      <SiteFooter />
    </main>
  );
}
