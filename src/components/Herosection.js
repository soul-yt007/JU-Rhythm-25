import { Button } from "@/components/ui/button";

import { useState } from "react";
import Image from "next/image";
import Navbar from "./Navbar";
import Link from "next/link"
import {motion} from "motion/react"
// import useMeasure from "react-use-measure";

export default function HeroSection({verticalRef}) {
  // const [ref, bounds] = useMeasure({ scroll: false });
  // const [isHover, setIsHover] = useState(false);
  // const [isPress, setIsPress] = useState(false); 
  // const mouseX = useMotionValue(0);
  // const mouseY = useMotionValue(0);

  // const resetMousePosition = () => {
  //   mouseX.set(0);
  //   mouseY.set(0);
  // };

  return (
    <section className="relative min-h-screen bg-black   ">
      <video
  className="absolute top-0 left-0 w-screen h-screen object-cover"
  src="/loop.webm"
  autoPlay
  loop
  muted
  playsInline
  poster="/bg.webp"
  preload="metadata"
></video>

      {/* Overlay to darken video for better text contrast */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      <Navbar verticalRef={verticalRef} />
      <div className="relative z-10 flex min-h-screen justify-center items-center">
        <div className="w-full text-center flex gap-20 flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          >
            <Image
        loading="lazy" src="/title.webp" width={650} height={250} alt="JU RHYTHM'25" />
          </motion.div>

          <div className="flex flex-col md:flex-row gap-4 items-center justify-center w-full ">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <Link href="https://drive.google.com/file/d/1Y2L2Df4Znc6RBmE7mjEAvZ2AsKLsuRDj/view?usp=drivesdk">
          <Button
                variant="secondary"
                size="lg"
                className={
                  "relative px-10 py-6 text-lg font-favorit bg-white text-gray-800 hover:bg-white hover:text-gray-800 rounded-full font-semibold"
                }
              >
                Guidelines
              </Button>
                  </ Link>
            </div>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                          {/* <Link > */}
              <Button
                variant="secondary"
                size="lg"
                onClick={() => verticalRef.current.scrollIntoView({ behavior: "smooth" })}
                className={
                  "relative px-12 py-7 text-xl font-favorit bg-white text-gray-800 hover:bg-white hover:text-gray-800 rounded-full font-semibold"
                }
              >
                Register Now
              </Button>
              {/* </Link> */}
            </div>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                            <Link href="https://drive.google.com/file/d/1HUOTZuvnJgJnoz5oSsf_xaMDiS4NWpDo/view?usp=sharing">

              <Button
                variant="secondary"
                size="lg"
                className={
                  "relative px-10 py-6 text-lg font-favorit bg-white text-gray-800 hover:bg-white hover:text-gray-800 rounded-full font-semibold"
                }
              >
                Schedule
              </Button>
                  </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 w-full h-20 bg-gradient-to-b from-transparent to-black"/>
    </section>
  );
}
