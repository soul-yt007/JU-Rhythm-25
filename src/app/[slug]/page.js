import Events from "@/components/EventsPage/Events";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getVerticles } from "@/sanity/lib/getVerticles/getVerticles";

export const revalidate = 0;
export const dynamicParams = true;

export async function generateStaticParams() {
    return []; // Returning an empty array as a placeholder
}

export default async function VerticlePage({ params }) {
    const { slug } = await params; // Properly destructure params

    // Fetch verticals data
    const result = await getVerticles();
    const verticals = result?.verticals;

    // Handle invalid data
    if (!Array.isArray(verticals)) {
        throw new Error("Failed to fetch verticals");
    }

    // Find the correct vertical by matching slug
    const verticle = verticals.find((v) => v.slug?.current === slug);

    if (!verticle) {
        // Return a not-found-like UI
        return (
            <div className="flex items-center justify-center min-h-screen bg-slate-900 text-white">
                <h1 className="text-4xl font-bold">404 - Vertical Not Found</h1>
            </div>
        );
    }

    // console.log(verticle);
    

    return (
        <div className="bg-slate-900 min-h-screen">
            {/* Container */}
            <div className="max-w-[110rem] mx-auto relative bg-black overflow-x-hidden">

                {/* Navbar */}
                <Navbar />

                {/* Events Section */}
                <div className="z-10 relative ">
                    <Events rzp={verticle.razorpaylink} events={verticle.events} />
                </div>

                {/* Footer */}
                <div className="snap-always snap-center">
                    <Footer />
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
        </div>
    );
}
