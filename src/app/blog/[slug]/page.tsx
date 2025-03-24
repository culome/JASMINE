"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionWrapper from "@/components/MotionWrapper";
import BlogCard from "@/components/BlogCard";

// Blog post type definition
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  slug: string;
  image: string;
  category: string;
  content: string;
}

// Blog post data (same as in the blog page)
const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Rise of Micro-Influencers in 2025",
    excerpt: "How smaller influencers with highly engaged audiences are becoming the preferred choice for brands looking for authentic connections.",
    date: "March 15, 2025",
    author: "Jessica Chen",
    slug: "rise-of-micro-influencers",
    image: "https://ext.same-assets.com/1135032861/379302950.png",
    category: "Influencer Trends",
    content: `
      <p>In recent years, brands have been shifting their focus from celebrity endorsements to micro-influencers – those with followings between 10,000 and 50,000. This trend has accelerated in 2025, with micro-influencers now dominating influencer marketing strategies.</p>

      <h2>Why Micro-Influencers?</h2>

      <p>The appeal of micro-influencers lies in their authenticity and engagement rates. Studies show that micro-influencers typically have engagement rates of around 6%, compared to just 1.7% for influencers with over a million followers.</p>

      <p>Brands are discovering that working with multiple micro-influencers can often deliver better results than a single celebrity endorsement. Their audiences trust their recommendations more, and they're seen as more relatable and authentic.</p>

      <h2>Cost-Effectiveness</h2>

      <p>Another major advantage is cost-effectiveness. While a major celebrity might charge tens of thousands for a single post, brands can work with dozens of micro-influencers for the same budget, reaching more diverse and engaged audiences.</p>

      <h2>Niche Targeting</h2>

      <p>Micro-influencers typically focus on specific niches, allowing brands to target very specific audiences. Whether it's sustainable fashion, vegan cooking, or tech gadgets, there's a micro-influencer specializing in almost every niche imaginable.</p>

      <h2>Building Authentic Relationships</h2>

      <p>The most successful brand-influencer partnerships in 2025 are those built on authentic relationships. When micro-influencers genuinely love a product, their enthusiasm comes through, and their audience responds positively.</p>

      <h2>Looking Forward</h2>

      <p>As we move further into 2025, we expect to see even more brands prioritizing micro-influencer partnerships as a core component of their marketing strategy. The era of micro-influence is just beginning.</p>
    `
  },
  {
    id: 2,
    title: "CTV Advertising: The Ultimate Guide for 2025",
    excerpt: "Everything you need to know about Connected TV advertising and how it's revolutionizing the way brands reach audiences.",
    date: "March 10, 2025",
    author: "Michael Thompson",
    slug: "ctv-advertising-guide",
    image: "https://ext.same-assets.com/1135032861/3647109097.png",
    category: "CTV",
    content: `
      <p>Connected TV (CTV) advertising has evolved significantly in recent years, and in 2025, it's become an essential component of most digital marketing strategies. This guide will walk you through everything you need to know about CTV advertising in 2025.</p>

      <h2>What is CTV Advertising?</h2>

      <p>CTV advertising refers to ads that appear on televisions connected to the internet, whether through smart TVs, streaming devices like Roku or Fire TV, or gaming consoles. Unlike traditional TV advertising, CTV offers advanced targeting, real-time performance metrics, and interactive features.</p>

      <h2>The Growth of CTV</h2>

      <p>By 2025, over 80% of households have at least one CTV device, and streaming has overtaken traditional cable TV in terms of viewership. This shift has created a massive opportunity for advertisers to reach engaged audiences in the living room environment.</p>

      <h2>Advanced Targeting Capabilities</h2>

      <p>One of the biggest advantages of CTV advertising is the ability to target specific audiences based on demographics, interests, viewing habits, and more. In 2025, AI-powered targeting has made these capabilities even more sophisticated, allowing for highly personalized ad experiences.</p>

      <h2>Measuring Success</h2>

      <p>Unlike traditional TV advertising, CTV provides detailed metrics on ad performance, including impressions, completion rates, and even conversions. This allows advertisers to optimize their campaigns in real-time for better results.</p>

      <h2>Integration with Other Channels</h2>

      <p>In 2025, the most successful CTV campaigns are those that integrate seamlessly with other marketing channels, including social media, influencer marketing, and digital display. This omnichannel approach creates a consistent brand experience across all touchpoints.</p>

      <h2>The Future of CTV Advertising</h2>

      <p>Looking ahead, we expect to see continued innovation in CTV advertising, with more interactive ad formats, better integration with e-commerce, and even more precise targeting capabilities. Brands that embrace these innovations will be well-positioned for success in the evolving media landscape.</p>
    `
  },
  {
    id: 3,
    title: "5 Ways to Measure Influencer Campaign ROI",
    excerpt: "Diving deep into the metrics that matter when evaluating the success of your influencer marketing campaigns.",
    date: "March 5, 2025",
    author: "Sophia Williams",
    slug: "measure-influencer-roi",
    image: "https://ext.same-assets.com/1135032861/4161622453.png",
    category: "Analytics",
    content: `
      <p>Measuring the ROI of influencer marketing campaigns has always been a challenge for marketers. In 2025, with advanced analytics tools and clearer metrics, it's become easier to demonstrate the value of influencer partnerships. Here are five effective ways to measure your influencer campaign ROI.</p>

      <h2>1. Engagement Metrics</h2>

      <p>While likes and comments are basic metrics, in 2025, sophisticated engagement analysis looks at the quality of interactions, sentiment analysis, and engagement trends over time. This provides a more nuanced understanding of how audiences are responding to influencer content.</p>

      <h2>2. Conversion Tracking</h2>

      <p>Using unique promo codes, UTM parameters, and affiliate links allows you to directly track conversions from influencer content. Advanced attribution models can now account for the influencer's role in the customer journey, even when they're not the last touchpoint before conversion.</p>

      <h2>3. Brand Lift Studies</h2>

      <p>Measuring changes in brand awareness, perception, and consideration before and after influencer campaigns provides valuable insights into their impact. In 2025, AI-powered brand lift studies can analyze these metrics with unprecedented accuracy.</p>

      <h2>4. Content Value Assessment</h2>

      <p>Calculating the value of the content created by influencers is another important ROI metric. Consider what it would cost to produce similar content in-house or through an agency, as well as the additional value of the influencer's distribution and credibility.</p>

      <h2>5. Long-term Relationship Value</h2>

      <p>In 2025, brands are increasingly focusing on long-term relationships with influencers rather than one-off campaigns. Measuring the cumulative impact of these partnerships over time provides a more accurate picture of ROI than looking at individual campaigns in isolation.</p>

      <h2>Conclusion</h2>

      <p>By combining these five measurement approaches, brands can develop a comprehensive understanding of their influencer marketing ROI. As technology continues to evolve, we can expect even more sophisticated measurement tools to emerge, making influencer marketing one of the most measurable channels in the marketing mix.</p>
    `
  },
  {
    id: 4,
    title: "Creating Authentic Influencer Partnerships",
    excerpt: "Tips for fostering genuine relationships with influencers that resonate with audiences and drive results.",
    date: "February 28, 2025",
    author: "Daniel Kim",
    slug: "authentic-influencer-partnerships",
    image: "https://ext.same-assets.com/1135032861/887807449.png",
    category: "Strategy",
    content: `
      <p>Authenticity has become the currency of influencer marketing in 2025. As audiences grow increasingly sophisticated at detecting inauthentic partnerships, brands must prioritize genuine relationships with influencers. Here's how to create authentic influencer partnerships that resonate with audiences.</p>

      <h2>Find the Right Match</h2>

      <p>The foundation of any authentic partnership is alignment between the brand and the influencer. This goes beyond demographic fit to include shared values, aesthetic compatibility, and genuine interest in the product category. In 2025, AI-powered influencer matching platforms can help identify potential partners with a high probability of authentic alignment.</p>

      <h2>Prioritize Long-term Relationships</h2>

      <p>One-off campaigns rarely feel authentic to audiences. Instead, focus on building long-term relationships with a select group of influencers. These ongoing partnerships allow influencers to develop a genuine connection with your brand and share their evolving experience with your products over time.</p>

      <h2>Give Creative Freedom</h2>

      <p>Influencers know their audience better than anyone. While providing guidelines is important, allowing influencers creative freedom results in more authentic content. In 2025, the most successful brands are those that trust their influencer partners to tell their story in a way that will resonate with their specific audience.</p>

      <h2>Focus on Value Exchange</h2>

      <p>Authentic partnerships provide value to all parties involved: the brand, the influencer, and the audience. Beyond monetary compensation, consider how your brand can support the influencer's goals, and how together you can provide genuine value to the audience.</p>

      <h2>Be Transparent</h2>

      <p>Transparency is a cornerstone of authenticity. Ensure that partnerships are clearly disclosed, and encourage influencers to share honest opinions, including constructive feedback. Audiences appreciate this transparency, and it builds trust in both the influencer and your brand.</p>

      <h2>Measure What Matters</h2>

      <p>When evaluating the success of authentic partnerships, look beyond surface-level metrics like reach and engagement. Consider metrics that reflect relationship-building, such as sentiment analysis, comment quality, and audience retention over time.</p>

      <h2>Conclusion</h2>

      <p>As we navigate the influencer marketing landscape of 2025, authenticity remains the north star for successful partnerships. By prioritizing genuine relationships, brands can create influencer partnerships that not only drive results but also build lasting connections with audiences.</p>
    `
  },
  {
    id: 5,
    title: "The Convergence of Influencer Marketing and CTV",
    excerpt: "How brands are combining influencer content with Connected TV advertising for powerful, multi-channel campaigns.",
    date: "February 20, 2025",
    author: "Emma Rodriguez",
    slug: "influencer-ctv-convergence",
    image: "https://ext.same-assets.com/1135032861/1178688129.png",
    category: "Trends",
    content: `
      <p>One of the most exciting trends in 2025's marketing landscape is the strategic convergence of influencer marketing and Connected TV (CTV) advertising. This powerful combination leverages the authenticity of influencer content with the reach and impact of the big screen, creating campaigns that resonate across multiple touchpoints.</p>

      <h2>From Social to Screen</h2>

      <p>Leading brands are now repurposing high-performing influencer content for CTV advertising. This approach brings authentic, relatable content to the television screen, maintaining consistency across channels while maximizing the value of influencer-created assets.</p>

      <h2>Influencer-Led CTV Shows</h2>

      <p>Beyond repurposing content, we're seeing the rise of influencer-led shows on streaming platforms. These programs, often sponsored by brands, provide a more immersive experience than traditional social media content while maintaining the authentic connection between influencers and their audiences.</p>

      <h2>Cross-Platform Storytelling</h2>

      <p>The most sophisticated campaigns of 2025 use both channels to tell interconnected stories. For example, a campaign might begin with a CTV ad that directs viewers to an influencer's social channels for more in-depth content or exclusive offers. This creates a seamless journey from awareness to consideration to conversion.</p>

      <h2>Data-Driven Integration</h2>

      <p>Advanced analytics now allow marketers to track audiences across both CTV and social media, enabling more precise targeting and personalization. Brands can identify viewers who have seen their CTV ads and retarget them with relevant influencer content, creating a cohesive multi-channel experience.</p>

      <h2>Authenticity at Scale</h2>

      <p>Perhaps the most valuable aspect of this convergence is the ability to maintain authenticity while achieving mass reach. CTV provides the scale that influencer marketing sometimes lacks, while influencer content brings the authenticity that traditional TV advertising often struggles to achieve.</p>

      <h2>Looking Forward</h2>

      <p>As technology continues to evolve, we expect to see even deeper integration between these channels, with interactive CTV ads that feature influencers and real-time synchronization between CTV content and social media experiences. The brands that master this convergence will set the standard for marketing effectiveness in the years to come.</p>
    `
  },
  {
    id: 6,
    title: "Global Influencer Marketing: Navigating Cultural Differences",
    excerpt: "Strategies for managing international influencer campaigns while respecting cultural nuances across markets.",
    date: "February 15, 2025",
    author: "James Wilson",
    slug: "global-influencer-marketing",
    image: "https://ext.same-assets.com/1135032861/4210046784.png",
    category: "Global Strategy",
    content: `
      <p>As brands increasingly expand their reach across borders, global influencer marketing has become a powerful strategy for connecting with diverse audiences. However, successful international campaigns require careful navigation of cultural differences and local nuances. Here's how leading brands are managing global influencer marketing in 2025.</p>

      <h2>Local Expertise is Essential</h2>

      <p>While centralized strategy is important for maintaining brand consistency, execution requires local expertise. Many global brands now work with regional teams or agencies who understand the cultural context, local platforms, and influencer landscape in each market.</p>

      <h2>Platform Variations</h2>

      <p>Different social platforms dominate in different regions, and even when the same platforms are used, the way people engage with them varies significantly. Successful global campaigns adapt not just the language but also the platform strategy for each market.</p>

      <h2>Cultural Sensitivity</h2>

      <p>What resonates in one culture may fall flat or even offend in another. Topics like humor, beauty standards, family dynamics, and even colors can have different connotations across cultures. Thorough cultural research and local review processes are critical for avoiding missteps.</p>

      <h2>Balancing Global and Local</h2>

      <p>The most effective global influencer campaigns find the sweet spot between global consistency and local relevance. This often involves creating a flexible global framework that allows for adaptation while maintaining key brand messages.</p>

      <h2>Language and Translation</h2>

      <p>Beyond simple translation, effective communication requires understanding of idioms, slang, and cultural references. In 2025, AI-powered cultural adaptation tools are helping brands navigate these complexities, but human review remains essential.</p>

      <h2>Regulatory Compliance</h2>

      <p>Influencer marketing regulations vary significantly across countries. Some have strict disclosure requirements, while others regulate specific product categories or claims. Global campaigns must navigate this complex regulatory landscape to avoid legal issues.</p>

      <h2>Measurement and Metrics</h2>

      <p>Different markets may require different success metrics based on platform usage, consumer behavior, and campaign objectives. A standardized yet flexible measurement framework allows for meaningful cross-market comparison while acknowledging regional differences.</p>

      <h2>Conclusion</h2>

      <p>Global influencer marketing offers tremendous opportunities for brands to connect with diverse audiences worldwide. By approaching these campaigns with cultural sensitivity, local expertise, and strategic flexibility, brands can create impactful influencer programs that resonate across borders while respecting cultural differences.</p>
    `
  }
];

export default function BlogPostPage() {
  const params = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    if (params.slug) {
      // Find the current post
      const currentPost = blogPosts.find(
        post => post.slug === params.slug
      );

      if (currentPost) {
        setPost(currentPost);

        // Find related posts (same category, excluding current post)
        const related = blogPosts
          .filter(p => p.category === currentPost.category && p.id !== currentPost.id)
          .slice(0, 3);

        setRelatedPosts(related);
      }
    }
  }, [params.slug]);

  if (!post) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-ic-purple">Post not found</h1>
          <p className="mt-4 mb-8">The blog post you're looking for doesn't exist or has been moved.</p>
          <Link href="/blog" className="bg-ic-purple text-white px-6 py-2 rounded-md hover:bg-opacity-90">
            Return to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header />

      <article className="bg-ic-bg-purple py-12">
        <div className="container mx-auto px-4">
          <MotionWrapper>
            <div className="max-w-4xl mx-auto">
              <Link
                href="/blog"
                className="inline-flex items-center text-ic-purple mb-6 hover:text-ic-pink transition-colors"
              >
                ← Back to Blog
              </Link>

              <span className="inline-block bg-ic-purple text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
                {post.category}
              </span>

              <h1 className="text-3xl md:text-5xl font-bold text-ic-purple mb-4">
                {post.title}
              </h1>

              <div className="flex items-center text-gray-600 mb-8">
                <span className="mr-6">{post.date}</span>
                <span>By {post.author}</span>
              </div>

              <div className="relative w-full h-[400px] mb-8 rounded-lg overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div
                className="prose prose-lg max-w-none bg-white p-8 rounded-lg"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </div>
          </MotionWrapper>

          {relatedPosts.length > 0 && (
            <div className="max-w-6xl mx-auto mt-16">
              <h2 className="text-2xl font-bold text-ic-purple mb-8 text-center">
                Related Articles
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map(post => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <Footer />
    </div>
  );
}
