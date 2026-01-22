// components/SiteHeader.tsx
import Link from "next/link";

const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Books", href: "/books" },
  { label: "Store", href: "/store" },
  { label: "Cine & Color", href: "/ccolor" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Press", href: "/press" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-black/90 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-wide">
          {/* LOGO text (дараа нь зураг болгож болно) */}
          <span className="text-white/90">Byambaa</span>
          <span className="text-white/60">HotGuy</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-white/70">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-white transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* right icon (placeholder) */}
        <a
          href="#"
          className="text-white/70 hover:text-white transition"
          aria-label="Instagram"
        >
          ⓘ
        </a>
      </div>
    </header>
  );
}
