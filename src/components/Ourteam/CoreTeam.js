"use client";
import React, { useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import Autoplay from "embla-carousel-autoplay";

import { ProfileCard } from "./ProfileCard";

const CoreTeam = ({ data }) => {
  const plugin = useRef(Autoplay({ delay: 2000, stopOnInteraction: true, stopOnMouseEnter: false, rootNode: (target) => target.parentElement }));
  return (
    <div className="bg-white/10 p-5 rounded-2xl my-10">
      <div className="text-center mb-12">
        <h2 className="text-[52px] font-bold text-white mb-4 font-bigshoulders">
          Core Team
        </h2>
        <p className="text-lg text-gray-400">
          The amazing individuals who make everything possible
        </p>
      </div>

      <Carousel
        className=" relative"
        plugins={[plugin.current]}

      >
        <CarouselContent>
          {Array.from({ length: Math.ceil(data.coreTeam.length / 6) }).map(
            (_, index) => {
              return (
                <CarouselItem key={index} className="w-[80%]">
                  <div className="grid grid-cols-2  md:w-[80%] mx-auto md:grid-cols-3 gap-6">
                    {data.coreTeam
                      .slice(index * 6, (index + 1) * 6)
                      .map((member, ind) => (
                        <ProfileCard
                          key={member._id}
                          name={member.name}
                          role={member.role}
                          position={member.position}
                          vertical={member.vertical}
                          imageUrl={member.imageUrl}
                          className={`h-40 min-h-40 max-h-40 md:max-h-64 md:min-h-64 aspect-square ${
                            ind % 3 === 0
                              ? "justify-self-center md:justify-self-start" // First element aligns left
                              : ind % 3 === 1
                                ? "justify-self-center md:justify-self-center" // Second element aligns center
                                : "justify-self-center md:justify-self-end" // Third element aligns right
                          }`}
                        />
                      ))}
                  </div>
                </CarouselItem>
              );
            }
          )}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default CoreTeam;
