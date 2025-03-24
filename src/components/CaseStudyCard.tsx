"use client";

import Image from "next/image";
import Link from "next/link";
import MotionWrapper from "./MotionWrapper";

interface CaseStudy {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  client: string;
  image: string;
  results: string[];
  slug: string;
}

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export default function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  return (
    <MotionWrapper
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <article className="bg-white rounded-lg overflow-hidden shadow-md h-full flex flex-col">
        <div className="relative h-48">
          <Image
            src={caseStudy.image}
            alt={caseStudy.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div className="p-4 w-full">
              <span className="bg-ic-purple text-white text-xs font-semibold px-3 py-1 rounded-full">
                {caseStudy.category}
              </span>
              <p className="text-white text-sm mt-2">Client: {caseStudy.client}</p>
            </div>
          </div>
        </div>

        <div className="p-6 flex-grow flex flex-col">
          <h3 className="text-xl font-bold mb-3 text-ic-purple">{caseStudy.title}</h3>
          <p className="text-gray-600 mb-4">{caseStudy.excerpt}</p>

          <div className="mt-auto">
            <h4 className="font-semibold text-ic-purple mb-2">Key Results:</h4>
            <ul className="space-y-1">
              {caseStudy.results.map((result, index) => (
                <li key={index} className="flex items-start text-sm">
                  <span className="text-ic-pink mr-2">•</span>
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </MotionWrapper>
  );
}
