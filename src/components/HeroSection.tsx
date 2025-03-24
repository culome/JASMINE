"use client";

import Image from "next/image";
import MotionWrapper from "./MotionWrapper";

export default function HeroSection() {
  return (
    <section className="py-12 md:py-24 bg-gradient-to-r from-ic-bg-purple to-ic-footer">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col space-y-6">
            <MotionWrapper>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                <span className="text-gradient-purple-pink block">Creating infinite content globally</span>
              </h1>
            </MotionWrapper>

            <MotionWrapper delay={0.2}>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-ic-purple">
                Bridging the world of influencers<br className="hidden sm:block" />
                with dynamic mobile and CTV<br className="hidden sm:block" />
                advertising
              </h2>
            </MotionWrapper>

            <MotionWrapper delay={0.4}>
              <div className="flex flex-wrap gap-4 mt-4 sm:mt-8">
                <div className="flex items-center space-x-2">
                  <div className="bg-ic-purple rounded-full p-1.5 sm:p-2">
                    <Image
                      src="https://ext.same-assets.com/1135032861/1003010626.svg"
                      alt="Global Reach"
                      width={20}
                      height={20}
                      className="w-4 h-4 sm:w-6 sm:h-6"
                    />
                  </div>
                  <span className="text-sm sm:text-base md:text-lg">Global Reach</span>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="bg-ic-purple rounded-full p-1.5 sm:p-2">
                    <Image
                      src="https://ext.same-assets.com/1135032861/1003010626.svg"
                      alt="Mobile & PC"
                      width={20}
                      height={20}
                      className="w-4 h-4 sm:w-6 sm:h-6"
                    />
                  </div>
                  <span className="text-sm sm:text-base md:text-lg">Mobile & PC</span>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="bg-ic-purple rounded-full p-1.5 sm:p-2">
                    <Image
                      src="https://ext.same-assets.com/1135032861/1003010626.svg"
                      alt="Creativity"
                      width={20}
                      height={20}
                      className="w-4 h-4 sm:w-6 sm:h-6"
                    />
                  </div>
                  <span className="text-sm sm:text-base md:text-lg">Creativity</span>
                </div>
              </div>
            </MotionWrapper>
          </div>

          <MotionWrapper
            variants={{
              hidden: { opacity: 0, x: 20 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.8, ease: "easeOut", delay: 0.3 }
              }
            }}
            className="mt-8 md:mt-0"
          >
            <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px]">
              <Image
                src="https://ext.same-assets.com/1135032861/1419242620.png"
                alt="Influencer Grid"
                fill
                className="object-contain"
              />
            </div>
          </MotionWrapper>
        </div>
      </div>
    </section>
  );
}
