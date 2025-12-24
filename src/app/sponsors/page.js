import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSponsor } from "@/sanity/lib/getSponsors/getSponsors";
import Image from "next/image";


export default async function Home() {
  const data = await getSponsor();
  console.log(data);
  

  return (
    <div className="min-h-screen bg-black  relative overflow-hidden">
      <Navbar />
      <div className=" mx-auto mt-20 relative  py-12 px-4 sm:px-6 lg:px-8 w-screen">
        <h1 className="text-5xl font-bold text-center relative  text-white mb-8 font-bigshoulders">
          Sponsors & Partners
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 max-w-4xl mx-auto">
          {data.data.sponsors.map((vertical, index) => (
            <Card
              key={index}
              className="bg-black backdrop-blur-lg border-gray-700 relative rounded-xl w-fit h-fit flex items-center justify-center p-0"
            >
              <div className="absolute -inset-1 group bg-gradient-to-r -z-10 from-indigo-500 via-purple-500 to-blue-500 rounded-xl blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <CardContent className="relative z-10 bg-black w-fit h-fit rounded-xl flex items-center justify-center p-0 w-[150px] h-[150px] md:min-w-[200px] md:min-h-[200px]">
                <Image src={vertical.imageUrl} alt={vertical.name} width={200} height={200} className="rounded-xl"/>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="absolute inset-0 z-0">
          {[...Array(200)].map((_, i) => (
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
                zIndex: -1,
              }}
            />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
