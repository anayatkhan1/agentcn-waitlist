import FAQs from "@/components/faqs-3";
import FeaturesSection from "@/components/features-3";
import FooterSection from "@/components/footer";
import HeroSection from "@/components/hero-section";

const LandingPage = () => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <HeroSection />
      <div id="features">
        <FeaturesSection />
      </div>
      <div id="about">
        <FAQs />
      </div>
      <FooterSection />
    </div>
  );
};

export default LandingPage;
