import Image from "next/image";
import { Cloud } from "@/components/Cloud";
import { ComingSoonLottie } from "@/components/ComingSoonLottie";
import { Socials } from "@/components/Socials";
import { SiteFooter } from "@/components/SiteFooter";
import { InterestForm } from "@/components/InterestForm";

const highlights = [
  { icon: "📚", text: "Questions linked to the NSW syllabus", tint: "bg-sky-light" },
  { icon: "💡", text: "Hints, help lessons and read-aloud", tint: "bg-yellow-light" },
  { icon: "🧭", text: "Learning activities, right in the browser", tint: "bg-pink-light" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Gradient background — pink/yellow/green like the portal */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-light via-pink-light to-yellow-light" />

      {/* Grid floor at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[30%] grid-floor bg-gradient-to-t from-white/80 to-transparent" />

      {/* Clouds */}
      <Cloud className="absolute top-16 left-[5%] w-32 h-16 animate-float opacity-80" />
      <Cloud className="absolute top-24 right-[8%] w-40 h-20 animate-float-slow opacity-70" />
      <Cloud className="absolute top-56 left-[22%] hidden w-24 h-12 animate-float-reverse opacity-60 md:block" />
      <Cloud className="absolute top-8 right-[32%] hidden w-28 h-14 animate-float opacity-75 md:block" />

      {/* Decorative floating shapes */}
      <div className="absolute top-80 left-[8%] hidden md:block w-8 h-8 rounded-full bg-purple opacity-60 animate-float-slow" />
      <div className="absolute top-72 right-[12%] hidden md:block w-6 h-6 rounded-full bg-orange opacity-50 animate-float-reverse" />
      <div className="absolute top-[36rem] right-[6%] w-10 h-10 rounded-full bg-yellow opacity-40 animate-bounce-gentle" />
      <div className="absolute top-[32rem] left-[4%] w-4 h-4 bg-lime rotate-45 opacity-50 animate-float" />

      {/* Main content */}
      <main className="relative z-10 flex flex-1 flex-col items-center px-6 pt-12 text-center">
        <div className="animate-float">
          <Image
            src="/worldwise-logo.png"
            alt="WorldWise Logo"
            width={200}
            height={200}
            className="drop-shadow-xl"
            priority
          />
        </div>

        <h1 className="-mt-4 text-5xl sm:text-7xl font-bold text-gray-800 tracking-tight">
          World<span className="text-lime-dark">Wise</span>
        </h1>

        <p className="mt-4 max-w-xl text-lg sm:text-xl text-gray-600 font-medium">
          Online learning for Australian schools. Students practise, get help, and explore,
          while teachers see how every student is progressing.
        </p>
        <p className="mt-3 max-w-lg text-base text-gray-500">
          Students stay engaged with practice, on-demand help and learning activities, while
          teachers get a clear picture of how the whole class is tracking.
        </p>

        <ComingSoonLottie />

        <ul className="mt-2 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
          {highlights.map((h) => (
            <li
              key={h.text}
              className="flex items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 text-left text-gray-700 shadow-sm"
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl ${h.tint}`}>
                {h.icon}
              </span>
              <span className="font-medium leading-snug">{h.text}</span>
            </li>
          ))}
        </ul>

        <section id="register" className="mt-12 w-full max-w-2xl scroll-mt-6">
          <h2 className="text-3xl font-bold text-gray-800">Interested for your school?</h2>
          <p className="mt-2 mb-6 text-gray-600">
            Leave your details and we&apos;ll let you know when WorldWise is ready.
          </p>
          <InterestForm />
        </section>

        <div className="mt-10">
          <Socials />
        </div>

        <p className="mt-8 text-sm text-gray-400">
          A product of{" "}
          <a
            href="https://sascoaustralia.com"
            className="text-gray-500 hover:text-gray-700 underline underline-offset-2 transition-colors"
          >
            SASCO Australia
          </a>
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
