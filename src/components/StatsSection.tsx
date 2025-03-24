"use client";

export default function StatsSection() {
  return (
    <section className="py-16 bg-gradient-to-r from-ic-light-purple/30 to-ic-light-pink/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {/* Stat 1 */}
          <div className="flex flex-col items-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-ic-purple mb-2">30+</h3>
            <p className="text-gray-700">Countries Covered</p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-ic-purple mb-2">200+</h3>
            <p className="text-gray-700">Brands Served</p>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-ic-purple mb-2">20k+</h3>
            <p className="text-gray-700">Influencer Network</p>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col items-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-ic-purple mb-2">100k+</h3>
            <p className="text-gray-700">Influencers Connected</p>
          </div>
        </div>
      </div>
    </section>
  );
}
