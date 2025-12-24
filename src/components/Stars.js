"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import VortexAnimation, { Vortex } from "./ui/vortex";
import Image from "next/image";

const verticals = [
  {
    title: "Harsh Gujral",
    src: "/posters/bellapanther.png",
  },
  {
    title: "B Praak",
    src: "/posters/harsh.jpg",
  },
  {
    title: "Comming Soon...",
    src: "/posters/praak.jpg",
  },
];

export default function StarsSection() {
  const [isMobile, setIsMobile] = useState(true);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1200);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section id="stars" className="relative md:min-h-screen py-24">
      <div className="absolute inset-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className={`absolute bg-white/60 rounded-full ${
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

      
      <div className="relative z-10 px-4 w-full max-w-7xl flex flex-col items-center justify-center gap-16 mx-auto">
        <div className="w-fit relative group ">
          <h2 className="  text-5xl md:text-8xl duration-500 font-bigshoulders tracking-wide font-bold text-center  text-white drop-shadow-md uppercase">
            Pronite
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
            if (!isMobile) {
              if (hoveredIndex === null || hoveredIndex !== index) {
                if (index === 0) {
                  transformStyles = {
                    transform: "translateX(20px) scale(1) rotateY(15deg)",
                  };
                } else if (index === 1) {
                  transformStyles = {
                    transform: "translateX(0px) scale(0.93) rotateY(0deg)",
                  };
                } else if (index === 2) {
                  transformStyles = {
                    transform: "translateX(-20px) scale(1) rotateY(-15deg)",
                  };
                }
              }
            }

            return (
              <div
                key={index}
                className={cn(
                  "relative w-48 md:w-44 lg:w-52 h-72 group bg-gray-800/50 backdrop-blur-sm text-white rounded-lg shadow-lg ",
                  "transition-all duration-500 ease-in-out",
                  !isMobile && hoveredIndex === index
                    ? "scale-110 rotate-0 translate-x-0 z-20"
                    : "",
                  !isMobile && hoveredIndex !== null && hoveredIndex !== index
                    ? "opacity-50"
                    : ""
                )}
                style={transformStyles}
                onMouseEnter={() => !isMobile && setHoveredIndex(index)}
                onMouseLeave={() => !isMobile && setHoveredIndex(null)}
              >
                <div className="absolute -inset-1 group bg-gradient-to-r z-10 from-indigo-500 via-purple-500 to-blue-500 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>

                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-black/50 opacity-75 hover:opacity-50 transition-opacity duration-500"></div>
                <div className="relative z-10 flex justify-center items-center h-full">
                  <Image
        loading="lazy"
                    src={vertical.src}
                    fill
                    className="w-full h-full object-cover rounded-xl"
                    alt={vertical.title}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="absolute right-0 -bottom-1/2 z-0">
        {/* <Image
        loading="lazy"
          src="/tars.webp"
          width={300}
          height={300}
          className="object-contain"
          alt="pink moon"
        /> */}
      </div>
    </section>
  );
}
