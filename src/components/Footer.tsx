"use client";

import Link from "next/link";
import Image from "next/image";
import MotionWrapper from "./MotionWrapper";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Services",
      links: [
        { label: "Influencer Marketing", href: "/" },
        { label: "CTV Advertising", href: "/#advertising" },
        { label: "Brand Ambassadors", href: "/services" },
        { label: "Content Production", href: "/services" },
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Contact", href: "/contacts" },
      ]
    }
  ];

  return (
    <footer className="w-full bg-ic-footer py-10 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and tagline */}
          <div className="col-span-1 md:col-span-2">
            <MotionWrapper>
              <Link href="/" className="inline-block mb-4">
                <Image
                  src="https://ext.same-assets.com/1135032861/849522504.png"
                  alt="Infinite Creative Logo"
                  width={140}
                  height={40}
                />
              </Link>

              <h2 className="text-xl font-bold mb-2">Creating infinite content globally</h2>
              <p className="text-sm md:text-base text-gray-600 mb-6 max-w-md">
                Bridging the world of influencers with dynamic mobile and CTV advertising
              </p>
            </MotionWrapper>
          </div>

          {/* Links sections */}
          {footerLinks.map((section, i) => (
            <div key={i} className="col-span-1">
              <h3 className="font-bold text-lg mb-4 text-ic-purple">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={link.href}
                      className="text-gray-600 hover:text-ic-pink transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-600 mb-4 md:mb-0">
            © {currentYear} Infinite Creative. All rights reserved
          </div>

          <div className="flex space-x-6">
            {/* Social media icons */}
            {['twitter', 'facebook', 'instagram', 'linkedin'].map((social) => (
              <a
                key={social}
                href={`#${social}`}
                className="text-gray-400 hover:text-ic-pink transition-colors"
                aria-label={`Follow us on ${social}`}
              >
                <span className="w-5 h-5 bg-ic-purple rounded-full inline-flex items-center justify-center">
                  <Image
                    src={`https://ext.same-assets.com/1135032861/2540277211.png`}
                    alt={social}
                    width={12}
                    height={12}
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
