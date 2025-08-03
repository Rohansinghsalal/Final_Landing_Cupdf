import Header from "../components/Header";
import StickyHeader from "../components/StickyHeader";
import HeroSection from "../components/HeroSection";
import AboutUsSection from "../components/AboutUsSection";
import OurApproachSection from "../components/OurApproachSection";
import FeaturedWorksSection from "../components/FeaturedWorksSection";
import NewsletterSection from "../components/NewsletterSection";
import TrainingEventsSection from "../components/TrainingEventsSection";
import Footer from "../components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-white font-mada">
      <Header />
      <StickyHeader />
      <HeroSection />
      <AboutUsSection />
      <OurApproachSection />
      <FeaturedWorksSection />
      <NewsletterSection />
      <TrainingEventsSection />
      <Footer />
    </div>
  );
}
