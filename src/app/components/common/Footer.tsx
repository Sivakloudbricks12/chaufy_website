"use client";

import Image from "next/image";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="w-full bg-black text-white px-6 md:px-16 lg:px-24 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* 🔹 LEFT */}
        <div>
          <h1 className="text-[#b6f04a] text-2xl tracking-widest font-semibold mb-6">
            CHAUFY
          </h1>

          <ul className="space-y-3 text-gray-300">
            <li>
              <Link href="/" className="hover:text-white cursor-pointer">
                Home
              </Link>
            </li>

            <li>
              <Link href="/about" className="hover:text-white cursor-pointer">
                About Us
              </Link>
            </li>

            <li>
              <Link href="/careers" className="hover:text-white cursor-pointer">
                Careers
              </Link>
            </li>

            <li>
              <Link href="/safety" className="hover:text-white cursor-pointer">
                Safety
              </Link>
            </li>

            <li>
              <Link href="/blog" className="hover:text-white cursor-pointer">
                Blog
              </Link>
            </li>

            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* 🔹 CENTER */}
        <div className="flex flex-col items-start md:items-center">
          <h2 className="text-lg mb-4">Download</h2>

          <div className="flex flex-col gap-3">
            <Image
              src="/home/appstore.png"
              alt="App Store"
              width={150}
              height={45}
            />
            <Image
              src="/home/gplay.png"
              alt="Google Play"
              width={150}
              height={45}
            />
          </div>
        </div>

        {/* 🔹 RIGHT */}
        <div className="flex flex-col items-start md:items-end">
          <h2 className="text-lg mb-4">Follow us</h2>

          <div className="flex items-center gap-6">
            {/* X / Twitter */}
            <a
              href="https://www.facebook.com/profile.php?id=61583106917795"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="white"
                className="cursor-pointer"
              >
                <path d="M18.244 2H21.5L14.7 9.7L22 22H16.2L11.7 14.8L5.6 22H2.3L9.5 13.7L2.5 2H8.5L12.6 8.6L18.244 2Z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/chaufymobility/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="white"
                className="cursor-pointer"
              >
                <path d="M7 2C4.2 2 2 4.2 2 7V17C2 19.8 4.2 22 7 22H17C19.8 22 22 19.8 22 17V7C22 4.2 19.8 2 17 2H7ZM12 7C14.8 7 17 9.2 17 12C17 14.8 14.8 17 12 17C9.2 17 7 14.8 7 12C7 9.2 9.2 7 12 7ZM18 6.3C18.4 6.3 18.7 6.6 18.7 7C18.7 7.4 18.4 7.7 18 7.7C17.6 7.7 17.3 7.4 17.3 7C17.3 6.6 17.6 6.3 18 6.3Z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/profile.php?id=61583106917795"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="white"
                className="cursor-pointer"
              >
                <path d="M13 22V12H16L16.5 8H13V6C13 4.9 13.3 4 15 4H16.6V0.4C16.3 0.3 15.2 0 14 0C11.3 0 9.5 1.6 9.5 4.7V8H7V12H9.5V22H13Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
