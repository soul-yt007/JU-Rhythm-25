"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children, onClick }) => (
  <Link
    href={href}
    className="text-white/60 font-favorit tracking-widest text-sm font-light hover:text-white duration-300"
    onClick={onClick}
  >
    {children}
  </Link>
);

export default function Navbar({ verticalRef }) {
  const [isOpen, setIsOpen] = React.useState(false);

  const slug = usePathname();

  const closeSheet = () => setIsOpen(false);

  return (
    <nav className="fixed top-4 right-2 md:left-1/2 transform -translate-x-1/2 z-50 w-fit max-w-xl">
      <div className="bg-[#1e1e1e] bg-opacity-70 backdrop-blur-md rounded-full px-4 py-2 gap-5 flex items-center justify-between">
        <div className="hidden md:flex text-white items-center space-x-6">
          <Image
            loading="lazy"
            src="/logo.webp"
            width={35}
            height={35}
            alt="JU Rhythm"
          />
          <NavLink href="/">Home</NavLink>
          {/* <p
            onClick={() =>
              verticalref.current.scrollIntoView({ behavior: "smooth" })
            }
          >
            Events
          </p> */}
          <p
            className="text-white/60 cursor-pointer font-favorit tracking-widest text-sm font-light hover:text-white duration-300"
            onClick={() =>
              slug === "/"
                ? verticalRef.current.scrollIntoView({ behavior: "smooth" })
                : (window.location.href = "/?scroll=true")
            }
          >
            Events
          </p>
          <NavLink href="/ourteam">Our Team</NavLink>
          <NavLink href="/sponsors">Sponsors</NavLink>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <Link href="/contactus">
            <Button
              variant="outline"
              className="rounded-full font-favorit  tracking-widest text-sm font-light duration-500 border border-gray-300 shadow-[0_0_10px_rgba(255,255,255,0.5)] hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
              Contact us
            </Button>
          </Link>
        </div>
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="bg-transparent hover:bg-white/10">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6 text-white" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-full sm:w-[300px] sm:h-fit bg-transparent border-none"
          >
            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 h-full flex flex-col">
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 top-4"
                onClick={closeSheet}
              >
                <X className="h-6 w-6" />
                <span className="sr-only">Close menu</span>
              </Button>
              <nav className="flex flex-col space-y-4 mt-12">
                <NavLink href="/">Home</NavLink>
                <p
                  className="text-white/60 cursor-pointer font-favorit tracking-widest text-sm font-light hover:text-white duration-300"
                  onClick={() =>
                    slug === "/"
                      ? verticalref.current.scrollIntoView({
                          behavior: "smooth",
                        })
                      : (window.location.href = "/?scroll=true")
                  }
                >
                  Events
                </p>
                <NavLink href="/ourteam">Our Team</NavLink>
                <NavLink href="/sponsors">Sponsors</NavLink>
                <div className="flex items-center space-x-4 mt-4">
                  <Link href="/contactus">
                    <Button
                      variant="outline"
                      className="rounded-full duration-500 border border-gray-300 shadow-[0_0_10px_rgba(255,255,255,0.5)] hover:shadow-[0_0_20px_rgba(255,255,255,0.8)] focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                    >
                      Contact us
                    </Button>
                  </Link>
                </div>
              </nav>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
