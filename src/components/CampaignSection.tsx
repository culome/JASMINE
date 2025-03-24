"use client";

import Image from "next/image";

export default function CampaignSection() {
  return (
    <section className="py-16 bg-ic-bg-purple">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-ic-purple mb-6">
              Deliver global-wide<br />campaign
            </h2>

            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <span className="text-ic-pink font-bold mr-2">-</span>
                <p>Reach multiple countries, over 100k influencers and 10m communities.</p>
              </li>
              <li className="flex items-start">
                <span className="text-ic-pink font-bold mr-2">-</span>
                <p>0 timezone execution and communication.</p>
              </li>
              <li className="flex items-start">
                <span className="text-ic-pink font-bold mr-2">-</span>
                <p>Campaigns go live at the right moment.</p>
              </li>
            </ul>
          </div>

          <div className="relative h-[400px]">
            <Image
              src="https://ext.same-assets.com/1135032861/1611414890.png"
              alt="Global Campaign Map"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
