'use client';

import Image from 'next/image';

interface ServiceCardProps {
  number: number;
  title: string;
  description: string[];
  imagePath: string;
}

const ServiceCard = ({
  number,
  title,
  description,
  imagePath,
}: ServiceCardProps) => (
  <div className="flex w-full sm:w-[48%] max-w-xl">
    {' '}
    {/* Updated width and max-width */}
    <figure className="rounded-2xl p-8 leading-3 w-full">
      <blockquote>
        <Image
          src={imagePath}
          alt={title}
          width={64}
          height={64}
          className="group-pic-w mb-2"
        />
        <h4 className="font-extrabold text-3xl text-gray-900">{`${number}. ${title}`}</h4>
        <p className="text-base font-medium leading-7 tracking-tight text-gray-400 sm:text-l mt-2">
          {description.map((item, index) => (
            <span key={index}>
              -{item}
              <br />
            </span>
          ))}
        </p>
      </blockquote>
    </figure>
  </div>
);

const services: ServiceCardProps[] = [
  {
    number: 1,
    title: 'Multi-layered Anti-fraud Mechanism',
    description: [
      'End-to-end campaign management',
      'Always-on content marketing',
      'Reporting & Analytics',
    ],
    imagePath: '/group153@2x.png',
  },
  {
    number: 2,
    title: 'User Behavior Distribution Model',
    description: ['Offline event set up', 'Influencer co-branding'],
    imagePath: '/group149@2x.png',
  },
  {
    number: 3,
    title: 'Transparent & Reliable Data',
    description: ['Celebrity partnership', 'Top influencer cooperation'],
    imagePath: '/group151@2x.png',
  },
  {
    number: 4,
    title: 'Machine Learning Algorithm',
    description: [
      'Authentic content production for digital ads',
      'shaped by creativity and culture',
    ],
    imagePath: '/group152@2x.png',
  },
];

export default function InfluencerServices() {
  return (
    <section className="py-16 bg-ic-bg-purple" id="services">
      <div className="w-full bg-white">
        <section className="flex flex-col items-center overflow-clip bg-white px-6 lg:px-20 py-16">
          <div className="mx-auto pb-2 text-center">
            <h2 className="font-bold tracking-tighter text-gray-900 text-influencer-size bg-clip-text text-4xl md:text-5xl lg:text-6xl">
              Anti-Fraud Expert
            </h2>
            <p className="mt-4 text-gray-600 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto">
              AI-powered fraud detection to eliminate invalid clicks and
              impressions.
            </p>
          </div>
          <div className="container mx-auto">
            {' '}
            {/* Added container wrapper */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-8 mt-8">
              {' '}
              {/* Updated gap and justify */}
              {services.map((service, index) => (
                <ServiceCard key={index} {...service} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
