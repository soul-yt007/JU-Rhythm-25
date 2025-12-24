"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Vortex } from "./ui/vortex";

export default function YoutubeSection() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    function updateSize() {
      setHeight(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <section
      id="Youtube"
      className="relative z-0 md:min-h-screen  py-24 "
    >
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
        <div className="w-fit relative group cursor-pointer ">
          <h2 className="  text-5xl md:text-7xl duration-500 font-bigshoulders tracking-wide font-bold text-center  text-white drop-shadow-md uppercase">
            AfterMovie
          </h2>
          </div>
            <div className="flex relative justify-center items-center ">
            <div className="absolute -inset-4 bg-gradient-to-r z-0 from-indigo-500 via-purple-500 to-blue-500 rounded-3xl blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <iframe
                className="w-full h-[56.25vh] md:h-[50vh] md:w-[40vw] rounded-2xl z-[1] object-cover"
                src="https://www.youtube.com/embed/H0Mh78eNTes?si=ekVklOOtAFVoauAb&amp;start=782"
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
        </div>
      {/* </Vortex> */}
    </section>
  );
}


