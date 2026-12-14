import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Help & Support — WorldWise App",
  description: "Get help with the WorldWise App.",
};

export default function HelpSupport() {
  return (
    <InfoPage title="Help & Support">
      <p>
        Need help with the WorldWise App, or have a question about your account? Email our
        support team and we&apos;ll get back to you as soon as we can.
      </p>
      <p className="pt-2">
        <a
          href="mailto:worldwise@sascoaustralia.com?subject=WorldWise%20App%20support"
          className="!no-underline inline-block rounded-full bg-lime-dark px-6 py-3 font-display text-base font-semibold !text-white shadow-md hover:bg-lime transition-colors"
        >
          worldwise@sascoaustralia.com
        </a>
      </p>
      <p>
        Please include your name, the device you&apos;re using, and a short description of the
        problem.
      </p>
    </InfoPage>
  );
}
