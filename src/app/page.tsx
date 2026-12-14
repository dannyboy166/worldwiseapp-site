import Image from "next/image";
import Link from "next/link";
import { Cloud } from "@/components/Cloud";
import { QuizMock } from "@/components/QuizMock";
import { Socials } from "@/components/Socials";
import { SiteFooter } from "@/components/SiteFooter";

const interestHref =
  "mailto:worldwise@sascoaustralia.com?subject=WorldWise%20for%20our%20school";

const features = [
  {
    icon: "📚",
    title: "Linked to the syllabus",
    body: "Questions are organised by stage, year and NSW syllabus topic across English, Maths, Science & Technology, HSIE, PDHPE and Creative Arts.",
    tint: "bg-sky-light",
  },
  {
    icon: "🧩",
    title: "Lots of ways to answer",
    body: "Select one, select all, true or false, written answers, sorting and linking, with pictures to make questions clearer.",
    tint: "bg-pink-light",
  },
  {
    icon: "💡",
    title: "Help when they're stuck",
    body: "Hints nudge students in the right direction, and short Get Help lessons explain the idea before they try again.",
    tint: "bg-yellow-light",
  },
  {
    icon: "🔊",
    title: "Read aloud",
    body: "Questions come with voice-overs, and pictures can be described aloud, so younger readers and students who need support can keep up.",
    tint: "bg-lime/25",
  },
  {
    icon: "🎮",
    title: "Games that reward learning",
    body: "Learning games, including a maths game and a racing game, sit right inside the portal.",
    tint: "bg-purple/20",
  },
  {
    icon: "💻",
    title: "Nothing to install",
    body: "WorldWise runs in the web browser on the laptops, Chromebooks and tablets schools already have.",
    tint: "bg-orange/20",
  },
];

const teachers = [
  "Set up your classes and students",
  "Build class activities from syllabus topics, or pick the exact questions",
  "See how each student went and where they need more help",
];

const students = [
  "See today's classwork as soon as they log in",
  "Answer questions with hints, help lessons and read-aloud",
  "Play learning games along the way",
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-sky-light via-pink-light to-yellow-light">
      {/* Decoration */}
      <Cloud className="absolute top-28 -left-6 w-32 h-16 animate-float opacity-70 md:left-[5%]" />
      <Cloud className="absolute top-6 right-[30%] hidden w-40 h-20 animate-float-slow opacity-70 md:block" />
      <Cloud className="absolute top-[34rem] -right-8 w-28 h-14 animate-float-reverse opacity-60 md:top-24 md:right-[8%]" />
      <div className="absolute top-52 left-[4%] hidden w-8 h-8 rounded-full bg-purple opacity-60 animate-float-slow md:block" />
      <div className="absolute top-36 right-[46%] hidden w-6 h-6 rounded-full bg-orange opacity-50 animate-float-reverse md:block" />

      {/* Header */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2" aria-label="WorldWise home">
          <Image src="/worldwise-logo.png" alt="" width={44} height={44} priority />
          <span className="text-2xl font-bold text-gray-800">
            World<span className="text-lime-dark">Wise</span>
          </span>
        </Link>
        <a
          href={interestHref}
          className="rounded-full bg-white/80 px-5 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-white transition-colors"
        >
          Contact us
        </a>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 pt-8 pb-20 md:grid-cols-2 md:pt-14">
        <div className="text-center md:text-left">
          <p className="mb-4 inline-block rounded-full bg-white/70 px-4 py-1.5 text-sm font-semibold text-gray-600">
            For Australian schools
          </p>
          <h1 className="text-5xl font-bold leading-[1.05] text-gray-800 sm:text-6xl">
            Learning that feels like <span className="text-lime-dark">play</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-gray-600 md:mx-0">
            WorldWise is an online learning platform for schools. Students practise
            syllabus-linked questions with hints, help lessons, read-aloud and games, and
            teachers can see how each student is going.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href={interestHref}
              className="rounded-full bg-lime-dark px-7 py-3.5 text-lg font-semibold text-white shadow-lg shadow-lime/40 hover:bg-lime transition-colors"
            >
              Bring WorldWise to your school
            </a>
            <a
              href="#features"
              className="rounded-full bg-white/80 px-7 py-3.5 text-lg font-semibold text-gray-700 shadow-sm hover:bg-white transition-colors"
            >
              See what&apos;s inside
            </a>
          </div>
        </div>
        <div className="animate-float-slow">
          <QuizMock />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 mx-auto max-w-6xl scroll-mt-8 px-6 py-16">
        <h2 className="text-center text-4xl font-bold text-gray-800">What&apos;s inside WorldWise</h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-lg text-gray-600">
          Built with teachers and curriculum writers to keep students practising, and enjoying
          it.
        </p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-3xl bg-white/90 p-6 shadow-md">
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${f.tint}`}>
                {f.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800">{f.title}</h3>
              <p className="mt-2 text-gray-600">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Teachers and students */}
      <section className="relative z-10 mx-auto grid max-w-6xl gap-6 px-6 py-16 md:grid-cols-2">
        {[
          { title: "For teachers", items: teachers, badge: "bg-sky", tick: "text-sky-700" },
          { title: "For students", items: students, badge: "bg-pink", tick: "text-pink-700" },
        ].map((col) => (
          <div key={col.title} className="rounded-3xl bg-white/90 p-8 shadow-md">
            <span className={`inline-block rounded-full px-4 py-1 text-sm font-bold text-white ${col.badge}`}>
              {col.title}
            </span>
            <ul className="mt-6 space-y-4">
              {col.items.map((item) => (
                <li key={item} className="flex gap-3 text-lg text-gray-700">
                  <span className={`font-bold ${col.tick}`}>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-4xl px-6 py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-white/90 px-8 py-12 text-center shadow-xl">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-yellow/60" />
          <div className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-sky/40" />
          <h2 className="relative text-4xl font-bold text-gray-800">Interested for your school?</h2>
          <p className="relative mx-auto mt-3 max-w-lg text-lg text-gray-600">
            We&apos;re bringing WorldWise to schools now. Get in touch and we&apos;ll show you
            how it works.
          </p>
          <a
            href={interestHref}
            className="relative mt-8 inline-block rounded-full bg-lime-dark px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-lime/40 hover:bg-lime transition-colors"
          >
            Register your interest
          </a>
          <p className="relative mt-4 text-sm text-gray-500">worldwise@sascoaustralia.com</p>
        </div>
      </section>

      {/* Bottom */}
      <div className="relative z-10 flex flex-col items-center gap-6 pt-6">
        <Socials />
        <p className="text-sm text-gray-500">
          A product of{" "}
          <a
            href="https://sascoaustralia.com"
            className="underline underline-offset-2 hover:text-gray-700 transition-colors"
          >
            SASCO Australia
          </a>
        </p>
      </div>
      <SiteFooter />
    </div>
  );
}
