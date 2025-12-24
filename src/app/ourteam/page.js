import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { ProfileCard } from "@/components/Ourteam/ProfileCard";

import { getStaff } from "@/sanity/lib/getStaff/getStaff";
import CoreTeam from "@/components/Ourteam/CoreTeam";


export default async function Home() {
  const data = await getStaff();
  


  return (
    <div className="min-h-screen bg-black overflow-hidden">
      <Navbar />
      <div className="max-w-6xl mx-auto pt-24 relative z-10 px-3">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold text-white mb-4 font-bigshoulders">
              Meet the Secretaries
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16 ">
            {data.staff[0].secretaries.map((member, index) => (
              <ProfileCard
                key={member._id}
                name={member.name}
                role={member.role}
                position={member.position}
                vertical={member.vertical}
                imageUrl={member.imageUrl}
                className={`min-h-56 max-h-56 md:min-h-72 md:max-h-72 aspect-[3/4] ${
            // Mobile layout: 2-1-2
            index === 2 ? 'col-span-2 sm:col-span-1 justify-self-center' : ''
                }`}
              />
            ))}
          </div>
        <CoreTeam data={data.staff[0]} />
      </div>
      <Footer />
      <div className="absolute inset-0 -z-10">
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
  );
}
