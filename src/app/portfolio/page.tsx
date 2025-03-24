import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/CaseStudyCard";

// Case studies data
const caseStudies = [
  {
    id: 1,
    title: "Global Beauty Brand Influencer Campaign",
    excerpt: "How we helped a leading beauty brand increase engagement by 300% with a coordinated global influencer strategy.",
    category: "Influencer Marketing",
    client: "Beauty Co.",
    image: "https://ext.same-assets.com/1135032861/379302950.png",
    results: ["300% increase in engagement", "2.5M impressions", "15% increase in sales"],
    slug: "beauty-brand-campaign"
  },
  {
    id: 2,
    title: "Tech Startup CTV Launch Campaign",
    excerpt: "Launching a new app with a coordinated CTV advertising campaign across multiple streaming platforms.",
    category: "CTV Advertising",
    client: "TechApp Inc.",
    image: "https://ext.same-assets.com/1135032861/3647109097.png",
    results: ["1M+ app downloads", "45% lower CPA than projected", "Featured in TechCrunch"],
    slug: "tech-app-launch"
  },
  {
    id: 3,
    title: "Food Delivery Service Multi-Channel Strategy",
    excerpt: "Combining influencer marketing with CTV advertising for a nationwide food delivery service.",
    category: "Integrated Campaigns",
    client: "QuickBite Delivery",
    image: "https://ext.same-assets.com/1135032861/4161622453.png",
    results: ["150% increase in new customers", "40% higher retention rate", "20% market share increase"],
    slug: "food-delivery-campaign"
  },
  {
    id: 4,
    title: "Fashion Retailer Micro-Influencer Program",
    excerpt: "Building an always-on micro-influencer program for a fast fashion retailer targeting Gen Z.",
    category: "Influencer Marketing",
    client: "Trendy Styles",
    image: "https://ext.same-assets.com/1135032861/887807449.png",
    results: ["5,000+ pieces of UGC created", "28% increase in social media followers", "$2M+ in attributed revenue"],
    slug: "fashion-micro-influencers"
  },
  {
    id: 5,
    title: "Streaming Service Content Promotion",
    excerpt: "Promoting a new original series through integrated CTV and influencer marketing.",
    category: "CTV Advertising",
    client: "StreamNow",
    image: "https://ext.same-assets.com/1135032861/1178688129.png",
    results: ["#1 trending show for 3 weeks", "4.2M social media mentions", "Record viewership for series premiere"],
    slug: "streaming-service-promotion"
  },
  {
    id: 6,
    title: "Global Sports Brand Ambassador Program",
    excerpt: "Creating a tiered ambassador program for a global sports apparel brand across 15 markets.",
    category: "Brand Ambassadors",
    client: "Athletic World",
    image: "https://ext.same-assets.com/1135032861/4210046784.png",
    results: ["120 ambassadors across 15 countries", "35% increase in brand trust metrics", "250M total content views"],
    slug: "sports-brand-ambassadors"
  }
];

export default function PortfolioPage() {
  // Group case studies by category
  const categorizedStudies = caseStudies.reduce((acc, study) => {
    acc[study.category] = acc[study.category] || [];
    acc[study.category].push(study);
    return acc;
  }, {} as Record<string, typeof caseStudies>);

  return (
    <div>
      <Header />

      <section className="py-12 md:py-16 bg-ic-bg-purple">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-ic-purple mb-4">
            Our Portfolio
          </h1>
          <p className="text-xl text-center text-gray-700 mb-12 max-w-3xl mx-auto">
            Case studies showcasing our successful influencer marketing and CTV advertising campaigns
          </p>

          {Object.entries(categorizedStudies).map(([category, studies]) => (
            <div key={category} className="mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-ic-purple mb-8 border-b border-ic-light-purple pb-2">
                {category}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {studies.map(study => (
                  <CaseStudyCard key={study.id} caseStudy={study} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-12 bg-gradient-to-r from-ic-light-purple/20 to-ic-light-pink/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-ic-purple mb-4">Ready to Create Your Success Story?</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-3xl mx-auto">
            Let us help you develop a customized influencer marketing or CTV advertising strategy that drives results.
          </p>
          <a
            href="/contacts"
            className="inline-block bg-gradient-to-r from-ic-purple to-ic-pink text-white font-bold py-3 px-8 rounded-md hover:opacity-90 transition-opacity"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
