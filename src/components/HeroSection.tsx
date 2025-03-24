"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-r from-ic-bg-purple to-ic-footer">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              <span className="text-gradient-purple-pink block">Creating infinite content globally</span>
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold text-ic-purple">
              Bridging the world of influencers<br />
              with dynamic mobile and CTV<br />
              advertising
            </h2>

            <div className="flex space-x-6 mt-8">
              <div className="flex items-center space-x-2">
                <div className="bg-ic-purple rounded-full p-2">
                  <Image
                    src="https://ext.same-assets.com/1135032861/1003010626.svg"
                    alt="Global Reach"
                    width={24}
                    height={24}
                  />
                </div>
                <span className="text-lg">Global Reach</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="bg-ic-purple rounded-full p-2">
                  <Image
                    src="https://ext.same-assets.com/1135032861/1003010626.svg"
                    alt="Mobile & PC"
                    width={24}
                    height={24}
                  />
                </div>
                <span className="text-lg">Mobile & PC</span>
              </div>

              <div className="flex items-center space-x-2">
                <div className="bg-ic-purple rounded-full p-2">
                  <Image
                    src="https://ext.same-assets.com/1135032861/1003010626.svg"
                    alt="Creativity"
                    width={24}
                    height={24}
                  />
                </div>
                <span className="text-lg">Creativity</span>
              </div>
            </div>
          </div>

          <div className="relative h-[400px]">
            <Image
              src="https://ext.same-assets.com/1135032861/1419242620.png"
              alt="Influencer Grid"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
