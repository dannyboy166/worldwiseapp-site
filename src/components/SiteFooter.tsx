import Link from "next/link";

const links = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/help-support", label: "Help & Support" },
];

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-8 flex flex-col items-center gap-2 px-6 pb-6 text-center text-sm text-gray-500">
      <nav className="flex flex-wrap justify-center gap-x-5 gap-y-1">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="hover:text-gray-700 transition-colors">
            {l.label}
          </Link>
        ))}
      </nav>
      <a
        href="mailto:worldwise@sascoaustralia.com"
        className="text-gray-400 hover:text-gray-600 transition-colors"
      >
        worldwise@sascoaustralia.com
      </a>
      <p className="text-xs text-gray-400">
        © {new Date().getFullYear()} SASCO Australia Pty Ltd
      </p>
    </footer>
  );
}
