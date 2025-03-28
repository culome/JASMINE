"use client";

import WorldMap from './WorldMap';

export default function CampaignSection() {
  return (
    <main className="min-h-screen bg-white p-4 md:p-8 lg:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h1 className="text-5xl font-bold mb-12 text-black">
          Covering <span className="italic text-7xl">50+</span>{' '}
          Countries/Regions Worldwide
        </h1>

        {/* Stats and Map */}
        <div className="relative">
          {/* Stats */}
          <div
            className="space-y-16 relative z-10 w-full"
            style={{ width: '30%' }}
          >
            {/* 400M+ */}
            <div className="text-right">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                400M+
              </h2>
              <p className="text-xl md:text-2xl">
                global ad creatives accumulated
              </p>
            </div>

            {/* 50+ */}
            <div className="text-right">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                50+
              </h2>
              <p className="text-xl md:text-2xl">
                countries/regions with ad tracking
              </p>
            </div>

            {/* 24+ */}
            <div className="text-right">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                24+
              </h2>
              <p className="text-xl md:text-2xl">
                media platforms providing global ad intelligence
              </p>
            </div>
          </div>

          {/* Map Component */}
          <div className="absolute top-0 right-0 w-2/3 h-full z-0">
            <img src="/map.png" alt="" />
          </div>
        </div>
      </div>
    </main>
  );
}
