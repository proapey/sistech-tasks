import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b">
      <Link
        href="/"
        className="font-bold text-xl text-pink-400"
      >
        SISTECH CAFE
      </Link>

      <div className="flex gap-6 items-center">
        <Link href="/menu">Menu</Link>
        <Link href="/about">About Us</Link>
        <Link href="/promo">Promo</Link>

        <Link
          href="/login"
          className="bg-pink-400 text-white px-3 py-1 rounded"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}