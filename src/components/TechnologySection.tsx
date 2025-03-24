"use client";

import Image from "next/image";

export default function TechnologySection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-ic-purple mb-6 text-center">
          Technology fuels the effectiveness of the campaign
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-ic-pink mb-4">Influencer DATA OS</h3>
            <p className="text-gray-700 mb-6">
              AI technology simplifies, accelerates, and optimizes the campaign,
              driving the brand's influencer ecosystem.
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <span className="font-semibold mr-2">1 -</span>
                <p>Real-time influencer update and identification</p>
              </div>
              <div className="flex items-start">
                <span className="font-semibold mr-2">2 -</span>
                <p>Automatic recommendation based on brand inquiries - AI-powered brand targeting</p>
              </div>
              <div className="flex items-start">
                <span className="font-semibold mr-2">3 -</span>
                <p>AI-powered data analysis</p>
              </div>
              <div className="flex items-start">
                <span className="font-semibold mr-2">4 -</span>
                <p>Machine learning strategy - historical campaigns empower the next</p>
              </div>
              <div className="flex items-start">
                <span className="font-semibold mr-2">5 -</span>
                <p>Media popularity support</p>
              </div>
            </div>
          </div>

          <div className="relative h-[350px]">
            <Image
              src="https://ext.same-assets.com/1135032861/1859979022.png"
              alt="Influencer DATA OS Dashboard"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
