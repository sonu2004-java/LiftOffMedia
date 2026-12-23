"use client";
import React, { useEffect, useRef, useState } from "react";

const team = [
  { name: "Sonu", role: "Social Media Manager & Research Strategist", img: "/assets/images/Sonu.jpeg" },
  { name: "Geet Taneja", role: "Creative Strategist", img: "/assets/images/Geet.jpeg" },
  { name: "Harpreet", role: "Operations and Studio Coordinator", img: "/assets/images/Harpreet.jpeg" },
  { name: "Raunak", role: "Chief Host", img: "/assets/images/raunak.jpeg" },
  { name: "Lalit", role: "Chief Editor & Cinematographer", img: "/assets/images/Lalit.jpeg" },
  { name: "Hardeep Singh Bains", role: "Director of Brand & Growth", img: "/assets/images/Hardeep.png" },
  { name: "Tushar Gupta", role: "Social Media Manager", img: "/assets/images/Tushar.JPG.jpeg" },
  { name: "Gaurav Yuvraj", role: "Junior Video Editor", img: "/assets/images/Gaurav.JPG.jpeg" },
];

export default function TeamCarousel() {
  const containerRef = useRef(null);
  const [offset, setOffset] = useState(0);

  // duplicate for seamless loop
  const extended = [...team, ...team];

  useEffect(() => {
    let animationFrame;
    let speed = 0.5; // 🔥 adjust speed here (lower = slower)

    const animate = () => {
      setOffset((prev) => {
        const container = containerRef.current;
        if (!container) return prev;

        const width = container.scrollWidth / 2;

        // reset smoothly
        if (prev >= width) return 0;

        return prev + speed;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="py-16 overflow-hidden" style={{ background: "#161616" }}>
      
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold" style={{ color: "#f5f5f5" }}>
          Meet our team
        </h2>
      </div>

      {/* Carousel */}
      <div className="relative max-w-6xl mx-auto overflow-hidden">

        <div
          ref={containerRef}
          className="flex gap-6"
          style={{
            transform: `translateX(-${offset}px)`,
          }}
        >
          {extended.map((member, i) => (
            <div
              key={i}
              className="min-w-[25%] bg-white/5 rounded-xl overflow-hidden"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-60 object-cover object-top grayscale hover:grayscale-0 transition"
              />

              <div className="p-4 text-center">
                <h3 className="text-white font-semibold">{member.name}</h3>
                <p className="text-gray-400 text-sm">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
