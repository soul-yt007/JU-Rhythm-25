
'use client'

import Image from "next/image"


const Gallery = () => {
  const gridItems = [
    { id: 1, colSpan: 1, rowSpan: 2, src: "/images/0.webp" },
    { id: 3, colSpan: 1, rowSpan: 1, src:"/images/1.webp" },
    { id: 2, colSpan: 1, rowSpan: 1, src:"/images/2.webp" },
    { id: 4, colSpan: 1, rowSpan: 1, src:"/images/3.webp" },
    { id: 5, colSpan: 1, rowSpan: 2,  src: "/images/4.webp" },
    { id: 6, colSpan: 1, rowSpan: 1, src:"/images/5.webp" },
    { id: 7, colSpan: 1, rowSpan: 1, src:"/images/6.webp" },
    { id: 8, colSpan: 1, rowSpan: 1, src:"/images/7.webp" },
    { id: 9, colSpan: 1, rowSpan: 1, src:"/images/8.webp" },
    { id: 10, colSpan: 1, rowSpan: 1, src:"/images/9.webp" },
    { id: 11, colSpan: 1, rowSpan: 1, src:"/images/10.webp" },
    { id: 12, colSpan: 1, rowSpan: 2, src: "/images/11.webp" },
    { id: 13, colSpan: 1, rowSpan: 1, src:"/images/12.webp" },
    { id: 14, colSpan: 1, rowSpan: 1, src:"/images/13.webp" },
    { id: 15, colSpan: 1, rowSpan: 1, src:"/images/14.webp" },
    { id: 16, colSpan: 1, rowSpan: 1, src:"/images/15.webp" },
    { id: 17, colSpan: 1, rowSpan: 1, src:"/images/16.webp" },
    { id: 18, colSpan: 1, rowSpan: 1, src:"/images/17.webp" },
    { id: 19, colSpan: 1, rowSpan: 1, src: "/images/18.webp" },
    { id: 20, colSpan: 1, rowSpan: 1, src:"/images/19.webp" },
    { id: 21, colSpan: 1, rowSpan: 1, src:"/images/20.webp" },
    { id: 22, colSpan: 1, rowSpan: 1, src:"/images/21.webp" },
    { id: 23, colSpan: 1, rowSpan: 2 , src: "/images/22.webp" },
    { id: 24, colSpan: 1, rowSpan: 1, src:"/images/23.webp" },
    { id: 25, colSpan: 1, rowSpan: 1, src:"/images/24.webp" },
    { id: 26, colSpan: 1, rowSpan: 1, src:"/images/25.webp" },
    { id: 27, colSpan: 1, rowSpan: 2,  src: "/images/26.webp" },
    { id: 28, colSpan: 1, rowSpan: 1, src:"/images/27.webp" },
    { id: 29, colSpan: 1, rowSpan: 1, src:"/images/28.webp" },
    { id: 30, colSpan: 1, rowSpan: 1, src:"/images/29.webp" },
    { id: 31, colSpan: 1, rowSpan: 1, src:"/images/30.jpg" },
  ]

  return (
    <section id="about" className="relative md:min-h-screen ">

    <div className="absolute inset-0">
      {[...Array(100)].map((_, i) => {
        const colors = ["#1a0673", "#0053a6", "#990085"];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const glow = `0 0 20px ${color}, 0 0 30px ${color}`;
        return (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 2 + 1}px`, // 1-3px size
              height: `${Math.random() * 2 + 1}px`, // 1-3px size
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 2 + 1.5}s`, // 1.5s - 3.5s
              backgroundColor: color,
              filter: `drop-shadow(${glow})`,
            }}
          />
        );
      })}
    </div>
    <div className="w-full max-w-[80%] mx-auto flex flex-col gap-16">
    <div className="w-full text-center relative group cursor-pointer ">
          <h2 className="  text-5xl md:text-8xl duration-500 font-bigshoulders tracking-wide font-bold text-center  text-white drop-shadow-md uppercase">
          glimpse
          </h2>
          </div>
        <div className="grid grid-cols-3 gap-5 auto-rows-[minmax(200px,auto)]">
          {gridItems.map((item) => (
            <div 
              key={item.id}
              className={`relative ${
                item.rowSpan === 2 ? 'row-span-2' : 'row-span-1'
              }`}
            >
              <Image
                src={item.src}
                alt="Solar eclipse over rocky terrain"
                fill
                sizes="26.67vw"
                className="object-cover rounded-xl"
              />
            </div>
          ))}
        </div>
      </div>
    </section>

  )
}

export default Gallery
