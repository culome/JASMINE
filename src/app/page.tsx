import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import CampaignSection from "@/components/CampaignSection";
import StatsSection from "@/components/StatsSection";
import InfluencerServices from "@/components/InfluencerServices";
import TechnologySection from "@/components/TechnologySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTVAdvertising from "@/components/CTVAdvertising";
import CTVPlus from "@/components/CTVPlus";
import AITargetingLanding from '@/components/AITargetingLanding';
import AdFormats from '@/components/AdFormats';
import SDK from '@/components/SDK';

export default function HomePage() {
  return (
    <main>
      <Header />
      <HeroSection />
      <AITargetingLanding />
      <CampaignSection />
      <StatsSection />
      <InfluencerServices />
      <AdFormats />
      <SDK />
      <TechnologySection />
      <TestimonialsSection />
      <CTVAdvertising />
      <CTVPlus />
      <Footer />
    </main>
  );
}
