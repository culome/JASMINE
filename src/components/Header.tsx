"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = isMobileMenuOpen ? 'auto' : 'hidden';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  const navItems = [
    { label: "Influencer Marketing", href: "/" },
    { label: "CTV Advertising", href: "/#advertising" },
    { label: "CTV+", href: "/#ctv" },
    { label: "Blog", href: "/blog" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contact", href: "/contacts" }
  ];

  const mobileNavItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Contacts", href: "/contacts" },
    { label: "About Us", href: "/about" }
  ];

  return (
    <header
      className={`w-full h-16 md:h-20 sticky z-50 top-0 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-md'
          : 'bg-ic-bg-purple'
      }`}
    >
      <div className="container mx-auto px-4 h-full">
        <div className="flex justify-start items-center h-full">
          {/* Logo */}
          <MotionWrapper whileHover={{ scale: 1.05 }}>
            <Link href="/" className="mr-4 md:mr-8">
              <Image
                src="https://ext.same-assets.com/1135032861/849522504.png"
                alt="Infinite Creative Logo"
                width={110}
                height={30}
                className="w-28 md:w-36"
                priority
              />
            </Link>
          </MotionWrapper>

          {/* Mobile menu button */}
          <button
            type="button"
            className="inline-flex items-center md:hidden ml-auto"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <Menu size={24} />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:block ml-auto">
            <ul className="flex font-extrabold space-x-4 lg:space-x-8 text-sm lg:text-lg">
              {navItems.map((item, index) => (
                <li key={index}>
                  <Link href={item.href}>
                    <p className="text-gradient-purple-pink hover:opacity-60 transition-opacity duration-300 whitespace-nowrap">
                      {item.label}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile navigation menu */}
      <div
        className={`fixed w-full h-full overflow-auto bg-white grid pt-20 left-0 z-10 transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 top-0" : "opacity-0 top-[-100%]"
        }`}
      >
        <button
          className="absolute right-4 top-4 p-2"
          onClick={closeMobileMenu}
          aria-label="Close mobile menu"
        >
          <X size={24} className="text-ic-purple" />
        </button>
        <ul className="sidebar-nav text-center leading-relaxed text-xl px-4">
          {mobileNavItems.map((item, index) => (
            <li key={index} className="mb-6 py-2 border-b border-gray-100">
              <Link href={item.href} onClick={closeMobileMenu}>
                <p className="text-ic-purple hover:text-ic-pink transition-colors">
                  {item.label}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
