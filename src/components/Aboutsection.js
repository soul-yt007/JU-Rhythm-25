import Image from "next/image";
import { Interstellar } from "./models/Intestellar";
import RenderModel from "./RenderModel";
import VortexAnimation, { Vortex } from "./ui/vortex";

export default function AboutSection() {
  return (
    <section id="about" className="relative md:md:min-h-screen ">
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
      <div className="relative z-10 flex flex-col lg:flex-row md:min-h-screen items-center w-full p-10 justify-center">
        <div className="w-full h-[70vh] p-10 rounded-3xl  gap-3  flex flex-col  justify-center ">
          <div className="md:w-fit w-full text-center relative group cursor-pointer ">
          <h1 className="mb-6 text-3xl lg:text-5xl text-center duration-500 font-bold font-bigshoulders uppercase w-full tracking-tight md:text-left  text-white sm:text-7xl">
            About RHYTHM&apos;25
          </h1>
          </div>


          <p className="w-full lg:max-w-xl text-center md:text-justify text-gray-200 font-light text-sm lg:text-lg font-favorit">
            JECRC Rhythm is more than just a fest—it’s a vibrant techno-cultural
            extravaganza that unites the brilliance of technology, the thrill of
            sports, the richness of culture, and the dynamism of media. It’s a
            celebration of creativity, innovation, and camaraderie, where
            diverse ideas and talents come together to create unforgettable
            memories. Whether you’re here to compete, perform, or simply revel
            in the festive spirit, Rhythm offers a platform to showcase your
            potential, connect with like-minded individuals, and experience the
            magic of endless fun under one roof.{" "}
          </p>
        </div>
        <div className="w-full md:w-1/2 h-[30vh] md:h-[90vh]">
          <RenderModel>
            {/* <Astronaut /> */}
            <Interstellar />
          </RenderModel>
        </div>
      </div>
      <div className="absolute -left-[90%] md:left-[-15%] -bottom-[60%] z-[1]">
        <Image
        loading="lazy"
          src="/pinkmoon.webp"
          width={500}
          height={500}
          className="object-contain"
          alt="pink moon"
        />

      </div>
    </section>
  );
}
