import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#112236] text-gray-300 mt-16 border-t border-gray-800">
      <div className="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <p>© 2026 Asyifa Nurfaiza. Dibuat dengan Next.js & Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <Link href="/" className="hover:text-white transition">
            Beranda
          </Link>
          <Link href="/tentang" className="hover:text-white transition">
            Tentang
          </Link>
          <Link href="/keahlian" className="hover:text-white transition">
            Keahlian
          </Link>
          <Link href="/proyek" className="hover:text-white transition">
            Proyek
          </Link>
          <Link href="/kontak" className="hover:text-white transition">
            Kontak
          </Link>
        </div>
      </div>
    </footer>
  );
}