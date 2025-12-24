import Image from "next/image";
import Link from "next/link";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";
export default function Footer() {
  return (
    <footer className="bg-white/10 relative h-[75vh] font-favorit text-gray-400 overflow-hidden py-12 px-4 md:px-6">
      <div className="flex flex-col md:flex-row items-center gap-9 w-full">
        {/* Tagline */}
        <div className="flex flex-col gap-5 md:w-1/3  md:pl-16">
          <div></div>
          <p className="text-xl capitalize text-center text-gray-300 font-favorit font-light">
            Beyond Horizons, Among the stars !
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col md:flex-row items-center justify-between w-2/3 gap-16">
          {/* Updates Links */}
          <div className="w-full md:w-1/3 flex flex-col items-start justify-center gap-4">
            <h3 className="text-base text-white font-semibold uppercase mb-4 tracking-wider ">
              Social Handles
            </h3>
            <nav className="flex flex-col space-y-3">
              <div className="flex relative group items-start gap-2 max-w-md md:max-w-xl overflow-hidden group">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24px"
                  height="24px"
                  className="absolute -top-1 fill-gray-400 group-hover:fill-gray-200 duration-500"
                >
                  {" "}
                  <path d="M 8 3 C 5.243 3 3 5.243 3 8 L 3 16 C 3 18.757 5.243 21 8 21 L 16 21 C 18.757 21 21 18.757 21 16 L 21 8 C 21 5.243 18.757 3 16 3 L 8 3 z M 8 5 L 16 5 C 17.654 5 19 6.346 19 8 L 19 16 C 19 17.654 17.654 19 16 19 L 8 19 C 6.346 19 5 17.654 5 16 L 5 8 C 5 6.346 6.346 5 8 5 z M 17 6 A 1 1 0 0 0 16 7 A 1 1 0 0 0 17 8 A 1 1 0 0 0 18 7 A 1 1 0 0 0 17 6 z M 12 7 C 9.243 7 7 9.243 7 12 C 7 14.757 9.243 17 12 17 C 14.757 17 17 14.757 17 12 C 17 9.243 14.757 7 12 7 z M 12 9 C 13.654 9 15 10.346 15 12 C 15 13.654 13.654 15 12 15 C 10.346 15 9 13.654 9 12 C 9 10.346 10.346 9 12 9 z" />
                </svg>
                <div className="flex flex-col md:flex-row ml-8">
                  <a
                    href={`https://www.instagram.com/rhythm.ju/`}
                    className="max-w-xs md:max-w-md inline-block align-bottom text-base  duration-500 group-hover:text-gray-200"
                  >
                    @rhythm.ju
                  </a>
                </div>
              </div>
              <div className="flex relative group items-start gap-2 max-w-md md:max-w-xl overflow-hidden group">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24px"
                  height="24px"
                  className="absolute -top-1 fill-gray-400 group-hover:fill-gray-200 duration-500"
                >
                  {" "}
                  <path d="M 8 3 C 5.243 3 3 5.243 3 8 L 3 16 C 3 18.757 5.243 21 8 21 L 16 21 C 18.757 21 21 18.757 21 16 L 21 8 C 21 5.243 18.757 3 16 3 L 8 3 z M 8 5 L 16 5 C 17.654 5 19 6.346 19 8 L 19 16 C 19 17.654 17.654 19 16 19 L 8 19 C 6.346 19 5 17.654 5 16 L 5 8 C 5 6.346 6.346 5 8 5 z M 17 6 A 1 1 0 0 0 16 7 A 1 1 0 0 0 17 8 A 1 1 0 0 0 18 7 A 1 1 0 0 0 17 6 z M 12 7 C 9.243 7 7 9.243 7 12 C 7 14.757 9.243 17 12 17 C 14.757 17 17 14.757 17 12 C 17 9.243 14.757 7 12 7 z M 12 9 C 13.654 9 15 10.346 15 12 C 15 13.654 13.654 15 12 15 C 10.346 15 9 13.654 9 12 C 9 10.346 10.346 9 12 9 z" />
                </svg>
                <div className="flex flex-col md:flex-row ml-8">
                  <a
                    href={`https://www.instagram.com/student_council_ju/`}
                    className="max-w-xs md:max-w-md inline-block align-bottom text-base  duration-500 group-hover:text-gray-200"
                  >
                    @student_council_ju
                  </a>
                </div>
              </div>
              <div className="flex relative group items-start gap-2 max-w-md md:max-w-xl overflow-hidden group">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24px"
                  height="24px"
                  className="absolute -top-1 fill-gray-400 group-hover:fill-gray-200 duration-500"
                >
                  {" "}
                  <path d="M 5 3 C 3.895 3 3 3.895 3 5 L 3 19 C 3 20.105 3.895 21 5 21 L 19 21 C 20.105 21 21 20.105 21 19 L 21 5 C 21 3.895 20.105 3 19 3 L 5 3 z M 5 5 L 19 5 L 19 19 L 5 19 L 5 5 z M 7.7792969 6.3164062 C 6.9222969 6.3164062 6.4082031 6.8315781 6.4082031 7.5175781 C 6.4082031 8.2035781 6.9223594 8.7167969 7.6933594 8.7167969 C 8.5503594 8.7167969 9.0644531 8.2035781 9.0644531 7.5175781 C 9.0644531 6.8315781 8.5502969 6.3164062 7.7792969 6.3164062 z M 6.4765625 10 L 6.4765625 17 L 9 17 L 9 10 L 6.4765625 10 z M 11.082031 10 L 11.082031 17 L 13.605469 17 L 13.605469 13.173828 C 13.605469 12.034828 14.418109 11.871094 14.662109 11.871094 C 14.906109 11.871094 15.558594 12.115828 15.558594 13.173828 L 15.558594 17 L 18 17 L 18 13.173828 C 18 10.976828 17.023734 10 15.802734 10 C 14.581734 10 13.930469 10.406562 13.605469 10.976562 L 13.605469 10 L 11.082031 10 z"></path>
                </svg>
                <div className="flex flex-col md:flex-row ml-8">
                  <a
                    href={`https://in.linkedin.com/company/student-council-jecrc-university`}
                    className="max-w-xs md:max-w-md inline-block align-bottom text-base uppercase duration-500 group-hover:text-gray-200"
                  >
                    STUdent Council JU
                  </a>
                </div>
              </div>
            </nav>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3562.022937385592!2d75.87491107449975!3d26.775538765973774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396dc892b8f05399%3A0x43fbca7105eca800!2sJECRC%20University!5e0!3m2!1sen!2sin!4v1736702862186!5m2!1sen!2sin"
            width="400"
            height="200"
            className="rounded-2xl"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Logo */}
        {/* <h2 className="absolute -bottom-[10%] text-[8rem] md:text-[12rem] font-bold text-white/60 leading-none w-full tracking-normal font-bigshoulders">
            JU RHYTHM
            <span className="absolute top-0 right-0 text-2xl md:text-3xl text-white.60">©</span>

          </h2> */}
        <div className="absolute -bottom-[3%] md:-bottom-[18%] w-screen max-w-[110rem] flex items-start justify-center gap-0">
          <h2 className="text-[4.2rem] md:text-[20rem] w-fit font-bold text-white/60 leading-none tracking-wide font-bigshoulders">
            JU RHYTHM
          </h2>
          <span className=" text-2xl md:text-3xl text-white/60">©</span>
        </div>
        <div className="absolute bottom-3 right-3  max-w-[110rem]">
          <HoverCard className="justify-self-end">
            <HoverCardTrigger className="w-fit">
            <div className="flex items-center justify-center p-3 w-fit bg-black rounded-full">
              <Image
                loading="lazy"
                src="/logo.webp"
                alt="JU Rhythm Logo"
                width={30}
                height={30}
                className="hover:opacity-80 transition-opacity"
              />
            </div>
            </HoverCardTrigger>
            <HoverCardContent className="bg-black text-white/80 border-none font-normal leading-8">
            Build By{" "}
                <a className="text-white font-semibold" href="https://www.linkedin.com/in/aman-janwani/">
                  Aman Janwani
                </a>{" "}
                & <br/> Designed by{" "}
                <a className="text-white font-semibold" href="https://www.linkedin.com/in/sakshamsaraogi/">
                  Saksham Saraogi
                </a>
            </HoverCardContent>
          </HoverCard>
        </div>
      </div>
    </footer>
  );
}
