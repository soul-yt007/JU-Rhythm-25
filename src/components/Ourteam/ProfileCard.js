import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

export function ProfileCard({ name, role, imageUrl, position, className, ...props }) {
  return (
    <Card {...props} className={`${className} relative overflow-hidden flex flex-col justify-end  p-4 transition-transform bg-gray-800 border-gray-700 rounded-xl shadow-lg`}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imageUrl}
          alt={`Profile picture of ${name}`}
          layout="fill"
          loading="lazy"
          className="object-cover w-full h-full"
        />
        {/* <div className="absolute inset-0 bg-black/40" /> Dark overlay */}
      </div>

      {/* Floating Content */}
      <CardContent className="relative z-10 flex flex-col items-center gap-0 rounded-md justify-center bg-white text-center text-black p-2">
        <h3 className="font-semibold tracking-wider text-xs md:text-base font-favorit ">{name}</h3>
        <p className="text-[10px] md:text-xs text-black">{position}</p>
      </CardContent>
    </Card>
  );
}
