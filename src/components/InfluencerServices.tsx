"use client";

export default function InfluencerServices() {
  return (
    <section className="py-16 bg-ic-bg-purple" id="services">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-ic-purple mb-12 text-center">
          Influencer Marketing Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Service 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4 flex">
              <span className="text-ic-pink font-bold text-xl mr-2">1.</span>
              <h3 className="text-xl font-bold">Influencer Campaigns</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>End-to-end campaign management</li>
              <li>Always-on content marketing</li>
              <li>Reporting & Analytics</li>
            </ul>
          </div>

          {/* Service 2 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4 flex">
              <span className="text-ic-pink font-bold text-xl mr-2">2.</span>
              <h3 className="text-xl font-bold">Offline Event Influencer Campaign</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Offline event set up</li>
              <li>Influencer co-branding</li>
            </ul>
          </div>

          {/* Service 3 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4 flex">
              <span className="text-ic-pink font-bold text-xl mr-2">3.</span>
              <h3 className="text-xl font-bold">Brand Ambassador</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Celebrity partnership</li>
              <li>Top influencer cooperation</li>
            </ul>
          </div>

          {/* Service 4 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="mb-4 flex">
              <span className="text-ic-pink font-bold text-xl mr-2">4.</span>
              <h3 className="text-xl font-bold">User Generated Content Production</h3>
            </div>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Authentic content production for digital ads</li>
              <li>Shaped by creativity and culture</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
