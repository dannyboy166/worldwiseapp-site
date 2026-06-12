import Image from "next/image";
import { Cloud } from "@/components/Cloud";
import { ComingSoonLottie } from "@/components/ComingSoonLottie";
import { Socials } from "@/components/Socials";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Gradient background — pink/yellow/green like the portal */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-light via-pink-light to-yellow-light" />

      {/* Grid floor at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[30%] grid-floor bg-gradient-to-t from-white/80 to-transparent" />

      {/* Clouds */}
      <Cloud className="absolute top-[8%] left-[5%] w-32 h-16 animate-float opacity-80" />
      <Cloud className="absolute top-[12%] right-[10%] w-40 h-20 animate-float-slow opacity-70" />
      <Cloud className="absolute top-[20%] left-[25%] w-24 h-12 animate-float-reverse opacity-60" />
      <Cloud className="absolute top-[5%] right-[30%] w-28 h-14 animate-float opacity-75" />
      <Cloud className="absolute top-[18%] right-[50%] w-20 h-10 animate-float-slow opacity-50" />

      {/* Decorative floating shapes */}
      <div className="absolute top-[30%] left-[8%] w-8 h-8 rounded-full bg-purple opacity-60 animate-float-slow" />
      <div className="absolute top-[25%] right-[12%] w-6 h-6 rounded-full bg-orange opacity-50 animate-float-reverse" />
      <div className="absolute bottom-[35%] left-[15%] w-5 h-5 rounded-full bg-sky opacity-50 animate-float" />
      <div className="absolute bottom-[40%] right-[8%] w-10 h-10 rounded-full bg-yellow opacity-40 animate-bounce-gentle" />
      <div className="absolute top-[45%] left-[4%] w-4 h-4 bg-lime rotate-45 opacity-50 animate-float" />
      <div className="absolute top-[50%] right-[5%] w-6 h-6 bg-pink rotate-12 opacity-40 animate-float-reverse" />

      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center justify-center px-6 text-center -mt-96">
        {/* WorldWise logo */}
        <div className="-mb-10 mt-24 animate-float">
          <Image
            src="/worldwise-logo.png"
            alt="WorldWise Logo"
            width={250}
            height={250}
            className="drop-shadow-xl"
            priority
          />
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl font-bold text-gray-800 mb-2 tracking-tight">
          World<span className="text-lime-dark">Wise</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 font-medium mb-8 max-w-md">
          Providing information and education through entertainment.
        </p>

        {/* Lottie animation */}
        <ComingSoonLottie />


        {/* Subtitle */}
        <p className="text-base sm:text-lg text-gray-500 font-normal mb-10 max-w-sm mt-16">
          Something exciting is on the way.
          <br />
          Stay tuned!
        </p>

        {/* Social links */}
        <Socials />

        {/* SASCO link */}
        <div className="mt-12">
          <p className="text-sm text-gray-400">
            A product of{" "}
            <a
              href="https://sascoaustralia.com"
              className="text-gray-500 hover:text-gray-700 underline underline-offset-2 transition-colors"
            >
              SASCO Australia
            </a>
          </p>
        </div>
      </main>

      {/* Contact email */}
      <footer className="relative z-10 mt-auto pb-6">
        <a
          href="mailto:worldwise@sascoaustralia.com"
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          worldwise@sascoaustralia.com
        </a>
      </footer>
    </div>
  );
}
