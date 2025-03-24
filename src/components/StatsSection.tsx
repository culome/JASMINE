"use client";

import MotionWrapper from "./MotionWrapper";
import { motion } from "framer-motion";

export default function StatsSection() {
  // Animation for counting up numbers
  const stats = [
    { value: 30, label: "Countries Covered", suffix: "+" },
    { value: 200, label: "Brands Served", suffix: "+" },
    { value: 20, label: "Influencer Network", suffix: "k+" },
    { value: 100, label: "Influencers Connected", suffix: "k+" },
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-ic-light-purple/30 to-ic-light-pink/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <MotionWrapper key={index} delay={0.1 * index}>
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 60,
                    delay: 0.1 * index,
                    duration: 0.6
                  }}
                  viewport={{ once: true }}
                  className="flex items-baseline"
                >
                  <h3 className="text-3xl md:text-4xl font-extrabold text-ic-purple">
                    {stat.value}
                  </h3>
                  <span className="text-xl font-bold text-ic-purple">
                    {stat.suffix}
                  </span>
                </motion.div>
                <p className="text-gray-700">{stat.label}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
