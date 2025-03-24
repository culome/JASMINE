"use client";

import Image from "next/image";

export default function CTVPlus() {
  return (
    <section className="py-16 bg-white" id="ctv">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-ic-purple mb-4">
            What's new? Influencer + CTV Advertising
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Feature 1 */}
          <div className="bg-ic-bg-purple p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-ic-purple rounded-full flex items-center justify-center text-white font-bold mr-4">
                1
              </div>
              <p className="font-semibold">
                Stands out more than conventional creative.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-ic-bg-purple p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-ic-purple rounded-full flex items-center justify-center text-white font-bold mr-4">
                2
              </div>
              <p className="font-semibold">
                Seamlessly integrates into every facet of daily life, whether on mobile, PC, TV, or tablet.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="bg-ic-bg-purple p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-ic-purple rounded-full flex items-center justify-center text-white font-bold mr-4">
                3
              </div>
              <p className="font-semibold">
                Delivers impactful reach to audiences, enhancing brand visibility and driving customer purchases.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-ic-purple mb-6">
            Unify the audience journey across all devices.<br />
            Target the right users on the most frequent channels.
          </h3>
        </div>

        <div className="flex justify-center space-x-4">
          {/* Device images */}
          <div className="relative w-[100px] h-[180px]">
            <Image
              src="https://ext.same-assets.com/1135032861/1957681923.png"
              alt="Mobile Device"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-[180px] h-[180px]">
            <Image
              src="https://ext.same-assets.com/1135032861/3317347717.png"
              alt="Tablet Device"
              fill
              className="object-contain"
            />
          </div>

          <div className="relative w-[200px] h-[180px]">
            <Image
              src="https://ext.same-assets.com/1135032861/3005533849.png"
              alt="TV Device"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
