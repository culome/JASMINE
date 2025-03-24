"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-ic-footer py-10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <Link href="/" className="mb-6">
            <Image
              src="https://ext.same-assets.com/1135032861/849522504.png"
              alt="Infinite Creative Logo"
              width={140}
              height={40}
            />
          </Link>

          <h2 className="text-2xl font-bold mb-2">Creating infinite content globally</h2>
          <p className="text-lg mb-6">Bridging the world of influencers with dynamic mobile and CTV advertising</p>

          <div className="text-sm text-gray-600">
            © {currentYear} Infinite Creative. All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
