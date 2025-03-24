"use client";

import { useState } from "react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      quote: "It was great working with Infinite Creative! They understand how influencers partner up with the brands. They offer excellent suggestions when I shoot the video!",
    },
    {
      id: 2,
      quote: "Local culture + brand request IC has done a wonderful job in cooperation. They're very professional and effective. I do cosplay and they know how cosplay works.",
    },
    {
      id: 3,
      quote: "IC has a deep understanding of anime culture. Love working with Shirly. She's professional and passionate! Always giving me a lot of advice on how to make the video better.",
    },
    {
      id: 4,
      quote: "Being an influencer is something about meeting the brand's requirements. IC has helped me a lot on communicating with the campaign understanding. They're so enthusiastic and always helpful.",
    },
    {
      id: 5,
      quote: "I make lifestyle content. Working with several agencies in the past, I can tell IC is one of the best agencies. They seem to know the influencer world! Each time they come to me, they will prepare and know what's the point.",
    },
    {
      id: 6,
      quote: "Infinite Creative is awesome! Though only working with Joey at one time, she's sooooo nice and she always responds very quickly. She's the bridge between the brand and me. I enjoy working with them!",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrevious = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="py-16 bg-ic-bg-purple">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-ic-purple mb-12 text-center">
          Words from influencers
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-md relative">
            <div className="flex justify-center mb-8">
              <div className="w-20 h-1 bg-ic-pink rounded-full"></div>
            </div>

            <p className="text-lg md:text-xl text-center mb-8">
              {testimonials[activeIndex].quote}
            </p>

            <div className="flex justify-center space-x-4">
              <button
                onClick={handlePrevious}
                className="w-10 h-10 rounded-full bg-ic-light-purple flex items-center justify-center text-white hover:bg-ic-purple transition-colors"
              >
                ←
              </button>

              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`w-3 h-3 rounded-full ${
                      index === activeIndex ? "bg-ic-pink" : "bg-gray-300"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-ic-light-purple flex items-center justify-center text-white hover:bg-ic-purple transition-colors"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
