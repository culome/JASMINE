"use client";

import MotionWrapper from "./MotionWrapper";

export default function InfluencerServices() {
  const services = [
    {
      id: 1,
      title: "Influencer Campaigns",
      features: [
        "End-to-end campaign management",
        "Always-on content marketing",
        "Reporting & Analytics"
      ]
    },
    {
      id: 2,
      title: "Offline Event Influencer Campaign",
      features: [
        "Offline event set up",
        "Influencer co-branding"
      ]
    },
    {
      id: 3,
      title: "Brand Ambassador",
      features: [
        "Celebrity partnership",
        "Top influencer cooperation"
      ]
    },
    {
      id: 4,
      title: "User Generated Content Production",
      features: [
        "Authentic content production for digital ads",
        "Shaped by creativity and culture"
      ]
    }
  ];

  return (
    <section className="py-16 bg-ic-bg-purple" id="services">
      <div className="container mx-auto px-4">
        <MotionWrapper>
          <h2 className="text-3xl md:text-4xl font-bold text-ic-purple mb-12 text-center">
            Influencer Marketing Services
          </h2>
        </MotionWrapper>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <MotionWrapper
              key={service.id}
              delay={0.15 * index}
              whileHover={{
                scale: 1.03,
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)"
              }}
              transition={{ type: "spring", stiffness: 400 }}
              className="bg-white p-6 rounded-lg shadow-md"
            >
              <div className="mb-4 flex">
                <span className="text-ic-pink font-bold text-xl mr-2">{service.id}.</span>
                <h3 className="text-xl font-bold">{service.title}</h3>
              </div>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                {service.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
