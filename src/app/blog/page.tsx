import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";

// Blog post data
const blogPosts = [
  {
    id: 1,
    title: "The Rise of Micro-Influencers in 2025",
    excerpt: "How smaller influencers with highly engaged audiences are becoming the preferred choice for brands looking for authentic connections.",
    date: "March 15, 2025",
    author: "Jessica Chen",
    slug: "rise-of-micro-influencers",
    image: "https://ext.same-assets.com/1135032861/379302950.png",
    category: "Influencer Trends"
  },
  {
    id: 2,
    title: "CTV Advertising: The Ultimate Guide for 2025",
    excerpt: "Everything you need to know about Connected TV advertising and how it's revolutionizing the way brands reach audiences.",
    date: "March 10, 2025",
    author: "Michael Thompson",
    slug: "ctv-advertising-guide",
    image: "https://ext.same-assets.com/1135032861/3647109097.png",
    category: "CTV"
  },
  {
    id: 3,
    title: "5 Ways to Measure Influencer Campaign ROI",
    excerpt: "Diving deep into the metrics that matter when evaluating the success of your influencer marketing campaigns.",
    date: "March 5, 2025",
    author: "Sophia Williams",
    slug: "measure-influencer-roi",
    image: "https://ext.same-assets.com/1135032861/4161622453.png",
    category: "Analytics"
  },
  {
    id: 4,
    title: "Creating Authentic Influencer Partnerships",
    excerpt: "Tips for fostering genuine relationships with influencers that resonate with audiences and drive results.",
    date: "February 28, 2025",
    author: "Daniel Kim",
    slug: "authentic-influencer-partnerships",
    image: "https://ext.same-assets.com/1135032861/887807449.png",
    category: "Strategy"
  },
  {
    id: 5,
    title: "The Convergence of Influencer Marketing and CTV",
    excerpt: "How brands are combining influencer content with Connected TV advertising for powerful, multi-channel campaigns.",
    date: "February 20, 2025",
    author: "Emma Rodriguez",
    slug: "influencer-ctv-convergence",
    image: "https://ext.same-assets.com/1135032861/1178688129.png",
    category: "Trends"
  },
  {
    id: 6,
    title: "Global Influencer Marketing: Navigating Cultural Differences",
    excerpt: "Strategies for managing international influencer campaigns while respecting cultural nuances across markets.",
    date: "February 15, 2025",
    author: "James Wilson",
    slug: "global-influencer-marketing",
    image: "https://ext.same-assets.com/1135032861/4210046784.png",
    category: "Global Strategy"
  }
];

export default function BlogPage() {
  return (
    <div>
      <Header />

      <section className="py-12 md:py-16 bg-ic-bg-purple">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center text-ic-purple mb-4">
            Infinite Creative Blog
          </h1>
          <p className="text-xl text-center text-gray-700 mb-12 max-w-3xl mx-auto">
            Insights, trends and strategies in influencer marketing and CTV advertising
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map(post => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
