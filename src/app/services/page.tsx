import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InfluencerServices from "@/components/InfluencerServices";
import TechnologySection from "@/components/TechnologySection";
import CTVAdvertising from "@/components/CTVAdvertising";
import CTVPlus from "@/components/CTVPlus";

export default function ServicesPage() {
  return (
    <div>
      <Header />

      <div className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-ic-purple mb-8 text-center">
            Our Services
          </h1>

          <p className="text-lg text-center mb-12">
            We offer comprehensive solutions for brands looking to connect with audiences through influencer marketing and CTV advertising.
          </p>
        </div>

        <InfluencerServices />
        <TechnologySection />
        <CTVAdvertising />
        <CTVPlus />
      </div>

      <Footer />
    </div>
  );
}
