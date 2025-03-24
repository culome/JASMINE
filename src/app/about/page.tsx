import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div>
      <Header />

      <div className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-ic-purple mb-8 text-center">
            About Infinite Creative
          </h1>

          <div className="bg-white rounded-lg shadow-md p-8 md:p-12 space-y-6">
            <p className="text-lg">
              Infinite Creative is a global marketing agency specializing in influencer marketing and CTV advertising.
              We bridge the gap between brands and audiences through dynamic, creative content.
            </p>

            <p className="text-lg">
              With a presence in over 30 countries and connections to more than 100,000 influencers worldwide,
              we help brands connect with audiences in authentic and meaningful ways.
            </p>

            <h2 className="text-2xl font-bold text-ic-purple mt-8 mb-4">Our Mission</h2>
            <p className="text-lg">
              Our mission is to create infinite content globally, connecting brands with their ideal audiences
              through the perfect blend of influencer partnerships and strategic advertising.
            </p>

            <h2 className="text-2xl font-bold text-ic-purple mt-8 mb-4">Our Approach</h2>
            <p className="text-lg">
              We believe in the power of authentic storytelling and leverage AI technology to optimize campaigns
              and deliver measurable results. By combining influencer marketing with CTV advertising, we create
              comprehensive strategies that reach audiences across all devices and platforms.
            </p>

            <h2 className="text-2xl font-bold text-ic-purple mt-8 mb-4">Why Choose Us</h2>
            <ul className="list-disc list-inside space-y-2 text-lg ml-4">
              <li>Global reach with local expertise</li>
              <li>Data-driven campaign optimization</li>
              <li>Seamless integration across multiple platforms</li>
              <li>End-to-end campaign management</li>
              <li>Authentic content that resonates with audiences</li>
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
