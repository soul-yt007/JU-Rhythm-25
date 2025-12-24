"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import VortexAnimation, { Vortex } from "./ui/vortex";
import Image from "next/image";

const verticals = [
  {
    title: "Technical",
    description: "Explore cutting-edge technologies and innovative solutions.",
    link: "/technical",
    src: "/posters/tech.png",
  },
  {
    title: "Cultural",
    description:
      "Immerse yourself in diverse cultural experiences and performances.",
    link: "/cultural",
    src: "/posters/cul.png",
  },
  {
    title: "Sports",
    description: "Engage in thrilling sports events and competitions.",
    link: "/sports",
    src: "/posters/spo.png",
  },
  {
    title: "Media",
    description: "Discover the latest trends in digital and traditional media.",
    link: "/media",
    src: "/posters/media.png",
  },
  {
    title: "Workshops",
    description:
      "Participate in hands-on learning experiences and skill-building sessions.",
    link: "/workshops",
    src: "/posters/mpower.png",
  },
];

export default function VerticalsSection({ verticleData }) {
  // const [verticleData, setVerticleData] = useState([]);
  const [isMobile, setIsMobile] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [stars, setStars] = useState(100);

  // useEffect(() => {
  //   const fetchVerticles = async () => {
  //     const data = await getVerticles();
  //     setVerticleData(data);
  //   };
  //   fetchVerticles();
  // }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1200);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section id="verticals" className="relative z-0 md:md:min-h-screen  py-24 ">
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className={`absolute bg-white/60 rounded-full duration-300 ${
              Math.random() > 0.5 ? "animate-twinkle" : ""
            }`}
            style={{
              width: `${Math.random() * 2 + 1}px`, // 1-3px size
              height: `${Math.random() * 2 + 1}px`, // 1-3px size
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 2 + 1.5}s`, // 1.5s - 3.5s
            }}
          />
        ))}
      </div>
      {/* <VortexAnimation /> */}

      <div className="relative z-10 px-4 w-full max-w-7xl flex flex-col items-center justify-center gap-16 mx-auto">
        <div className="w-fit relative group cursor-pointer ">
          <h2 className="  text-5xl md:text-8xl duration-500 font-bigshoulders tracking-wide font-bold text-center  text-white drop-shadow-md uppercase">
            Events
          </h2>
        </div>
        <div
          className="flex flex-wrap xl:flex-row justify-center items-center gap-8 md:gap-4 lg:gap-12"
          style={{
            perspective: "1000px",
          }}
        >
          {verticals.map((vertical, index) => {
            let transformStyles = {};
            let zIndex = 10 - index; // Base z-index for stacking

            if (!isMobile) {
              if (hoveredIndex === null || hoveredIndex !== index) {
                // Non-hovered cards
                if (index === 0) {
                  transformStyles = {
                    transform: "translateX(40px) scale(1) rotateY(20deg)",
                  };
                } else if (index === 1) {
                  transformStyles = {
                    transform: "translateX(20px) scale(0.95) rotateY(15deg)",
                  };
                } else if (index === 2) {
                  transformStyles = {
                    transform: "translateX(0px) scale(0.93) rotateY(0deg)",
                    marginLeft: "-15px",
                    marginRight: "-15px",
                  };
                } else if (index === 3) {
                  transformStyles = {
                    transform: "translateX(-20px) scale(0.95) rotateY(-15deg)",
                  };
                } else if (index === 4) {
                  transformStyles = {
                    transform: "translateX(-40px) scale(1) rotateY(-20deg)",
                  };
                }
              } else {
                // Hovered card
                zIndex = 20;
              }
            }

            return (
              <div
                key={index}
                className={cn(
                  "relative w-48 md:w-44 lg:w-52 h-72 bg-gray-800/50 backdrop-blur-sm text-white rounded-lg shadow-lg",
                  "transition-all duration-500 ease-in-out",
                  !isMobile && hoveredIndex === index
                    ? "scale-110 rotate-0 translate-x-0"
                    : ""
                )}
                style={{
                  ...transformStyles,
                  zIndex, // Apply zIndex dynamically
                }}
                onMouseEnter={() => !isMobile && setHoveredIndex(index)}
                onMouseLeave={() => !isMobile && setHoveredIndex(null)}
              >
                <div className="absolute -inset-1 group bg-gradient-to-r z-10 from-indigo-500 via-purple-500 to-blue-500 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>

                <Image
        loading="lazy"
                  src={vertical.src}
                  alt={vertical.title}
                  layout="fill"
                  objectFit="cover"
                  className="absolute inset-0 z-10 rounded-lg"
                />
                <div className="relative z-20 flex flex-col justify-end items-center h-full px-4 pb-6 text-center bg-gradient-to-br from-purple-900/20 to-black/20">
                  <a
                    href={vertical.link}
                    className="inline-block bg-white text-purple-900 px-4 py-2 rounded-full text-sm font-semibold hover:bg-purple-100 transition-colors duration-300"
                  >
                    See Events
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="absolute -left-10 -bottom-1/3 z-0">
        <Image
        loading="lazy"
          src="/galaxy.webp"
          width={500}
          height={500}
          className="object-contain"
          alt="Galaxy"
        />
      </div>
    </section>
  );
}
