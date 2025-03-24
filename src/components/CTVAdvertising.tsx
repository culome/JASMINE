"use client";

import Image from "next/image";

export default function CTVAdvertising() {
  return (
    <section className="py-16 bg-gradient-to-r from-ic-light-pink/20 to-ic-light-purple/20" id="advertising">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-gradient-purple-pink">
              Expand beyond influencer marketing with comprehensive<br />
              CTV advertising
            </span>
          </h2>
          <p className="text-lg text-gray-700">
            We are a leading CTV marketing agency with a global reach
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-ic-purple mb-8 text-center">
            Covering 2000+ TV channels and apps
          </h3>

          <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4 justify-items-center">
            {/* TV Channels Logos */}
            {Array.from({ length: 9 }).map((_, index) => (
              <div
                key={index}
                className="bg-white p-2 rounded-lg shadow-sm flex items-center justify-center w-20 h-20"
              >
                <Image
                  src={`https://ext.same-assets.com/1135032861/${3433259536 + index}.png`}
                  alt={`TV Channel ${index + 1}`}
                  width={50}
                  height={50}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-ic-purple mb-4">
              Reaching over 10m+<br />
              communities in just<br />
              5 minutes
            </h3>
          </div>

          <div className="relative h-[300px]">
            <Image
              src="https://ext.same-assets.com/1135032861/1658856735.png"
              alt="CTV Reach Illustration"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
