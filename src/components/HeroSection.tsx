"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative bg-emerald-800">
      {/* Main Hero Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl">
          <h1
            className="font-mono font-extrabold text-black text-5xl lg:text-6xl"
            style={{ lineHeight: '80px' }}
          >
            AI Intelligent Integration, Driving Infinite Growth
          </h1>
        </div>
      </div>

      {/* Features Section with Background */}
      <div className="relative bg-[url('/background2x.png')] bg-cover bg-center">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl text-gray-50">
            {/* Subtitle Content */}
            <div className="font-mono font-semibold space-y-2 mb-12">
              <h2 className="text-3xl">
                From traffic acquisition to efficient conversion
              </h2>
              <h2 className="text-3xl">
                Jasmine Media provides a one-stop solution,
              </h2>
              <h2 className="text-3xl">
                helping you optimize every step of your marketing journey
              </h2>
            </div>

            {/* Feature Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 font-mono font-extrabold">
              <div className="flex items-center space-x-3">
                <Image
                  alt="Global Reach Icon"
                  loading="lazy"
                  width={25}
                  height={25}
                  className="object-contain"
                  src="/m-icon1@2x.png"
                />
                <span>Global Reach</span>
              </div>

              <div className="flex items-center space-x-3">
                <Image
                  alt="Mobile & PC Icon"
                  loading="lazy"
                  width={25}
                  height={25}
                  className="object-contain"
                  src="/m-icon2@2x.png"
                />
                <span>Mobile & PC</span>
              </div>

              <div className="flex items-center space-x-3">
                <Image
                  alt="Creativity Icon"
                  loading="lazy"
                  width={25}
                  height={25}
                  className="object-contain"
                  src="/m-icon3@2x.png"
                />
                <span>Creativity</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
