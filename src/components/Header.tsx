"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="w-full h-20 sticky z-50 top-0 bg-ic-bg-purple">
      <div className="container mx-auto px-4 h-full">
        <div className="flex justify-start items-center h-full">
          {/* Logo */}
          <Link href="/" className="mr-8">
            <Image
              src="https://ext.same-assets.com/1135032861/849522504.png"
              alt="Infinite Creative Logo"
              width={140}
              height={40}
              priority
            />
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex items-center md:hidden ml-auto"
            onClick={toggleMobileMenu}
          >
            <Menu size={24} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:block ml-auto">
            <ul className="flex font-extrabold space-x-20 text-lg">
              <li>
                <Link href="/">
                  <p className="text-gradient-purple-pink hover:opacity-60 transition-opacity duration-300">
                    Influencer Marketing
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/#advertising">
                  <p className="text-gradient-purple-pink hover:opacity-60 transition-opacity duration-300">
                    CTV Advertising
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/#ctv">
                  <p className="text-gradient-purple-pink hover:opacity-60 transition-opacity duration-300">
                    CTV+
                  </p>
                </Link>
              </li>
              <li>
                <Link href="/contacts">
                  <p className="text-gradient-purple-pink hover:opacity-60 transition-opacity duration-300">
                    Contact
                  </p>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile navigation menu */}
      <div
        className={`fixed w-full h-full overflow-hidden bg-white grid pt-[120px] left-0 z-10 transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 top-0" : "opacity-0 top-[-100%]"
        }`}
      >
        <button
          className="absolute right-0 p-5"
          onClick={toggleMobileMenu}
        >
          ✕
        </button>
        <ul className="sidebar-nav text-center leading-relaxed text-xl">
          <li className="mb-4">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
              <p>Home</p>
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/services" onClick={() => setIsMobileMenuOpen(false)}>
              <p>Services</p>
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/contacts" onClick={() => setIsMobileMenuOpen(false)}>
              <p>Contacts</p>
            </Link>
          </li>
          <li className="mb-4">
            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>
              <p>About Us</p>
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
