import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

export function InfoPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-light via-pink-light/40 to-yellow-light">
      <header className="px-6 py-5">
        <Link href="/" className="inline-flex items-center gap-2" aria-label="WorldWise home">
          <Image src="/worldwise-logo.png" alt="" width={44} height={44} />
          <span className="text-2xl font-bold text-gray-800">
            World<span className="text-lime-dark">Wise</span>
          </span>
        </Link>
      </header>

      <main className="flex-1 px-6 pb-16">
        <article className="mx-auto max-w-3xl rounded-3xl bg-white/90 p-6 shadow-lg sm:p-10">
          <h1 className="mb-8 text-3xl font-bold text-gray-800 sm:text-4xl">{title}</h1>
          <div className="space-y-4 font-sans text-[15px] leading-relaxed text-gray-700 [&_a]:text-sky-700 [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-800 [&_ol]:list-[lower-alpha] [&_ol]:space-y-1 [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            {children}
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
