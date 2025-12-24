"use client";

import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import StarsSection from "@/components/Stars";
import YoutubeSection from "@/components/YoutubeSection";
import React, { useRef, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import HeroSection from "@/components/Herosection";
import AboutSection from "@/components/Aboutsection";
import VerticalsSection from "@/components/Verticalssection";

// Create a separate component for the parts that use useSearchParams
function MainContent({ verticalRef, setIsVideoPlayed }) {
  const searchParams = useSearchParams();
  const scrollVER = searchParams.get("scroll");

  useEffect(() => {
    if (scrollVER === "true" && verticalRef?.current) {
      setIsVideoPlayed(true);
      setTimeout(() => {
        verticalRef.current.scrollIntoView({ behavior: "smooth" });
      }, 1000);
    }
  }, [scrollVER, verticalRef, setIsVideoPlayed]);

  return null; // This component only handles the scroll effect
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isVideoPlayed, setIsVideoPlayed] = useState(false);
  const videoRef = useRef(null);
  const verticalRef = useRef(null);

  useEffect(() => {
    const hasPlayed = sessionStorage.getItem("videoPlayed");

    if (hasPlayed) {
      setIsVideoPlayed(true);
      setLoading(false);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem("videoPlayed", "true");
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleVideoTimeUpdate = () => {
    const video = videoRef.current;
    if (video && video.duration - video.currentTime <= 0) {
      setLoading(false);
      sessionStorage.setItem("videoPlayed", "true");
    }
  };

  return (
    <div className="mx-auto bg-slate-900 z-30">
      <Suspense fallback={null}>
        <MainContent
          verticalRef={verticalRef}
          setIsVideoPlayed={setIsVideoPlayed}
        />
      </Suspense>
      <div className="max-w-[110rem] mx-auto bg-black overflow-x-hidden">
        {loading ? (
          !isVideoPlayed && (
            <div className="fixed inset-0 z-50 flex justify-center items-center">
              <video
                ref={videoRef}
                className="absolute top-0 left-0 w-screen h-screen object-cover"
                src="/loading.webm"
                autoPlay
                muted
                playsInline
                onTimeUpdate={handleVideoTimeUpdate}
                poster="/bg.webp"
                preload="auto"
              />
            </div>
          )
        ) : (
          <>
            <div className="snap-always snap-center">
              <HeroSection verticalRef={verticalRef} />
            </div>
            <div className="snap-always snap-center">
              <AboutSection />
            </div>
            <div className="snap-always snap-center">
              <StarsSection />
            </div>
            <div ref={verticalRef} className="snap-always snap-center">
              <VerticalsSection />
            </div>
            <div className="snap-always snap-center">
              <Gallery />
            </div>
            <div className="snap-always snap-center">
              <YoutubeSection />
            </div>
            <div className="snap-always snap-center">
              <Footer />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
