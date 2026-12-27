"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const sectionIds = ["home", "projects", "about", "contact"];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;

      if (isAtBottom) {
        setActiveHash("#contact");
        return;
      }

      const triggerPoint = window.innerHeight * 0.35;
      let currentSection = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerPoint) {
            currentSection = id;
          }
        }
      }

      setActiveHash(`#${currentSection}`);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] as const }}
      className={`fixed top-0 left-0 z-50 flex w-full justify-center py-2 transition-[margin] duration-300 ${
        isScrolled ? "mt-3 md:mt-4" : "mt-4 md:mt-[25px]"
      }`}
    >
      {/* Floating glass pill backdrop when scrolled */}
      <div className="pointer-events-none absolute inset-0 flex justify-center">
        <div
          className={`h-full w-[94%] max-w-[1360px] rounded-full transition-all duration-300 ${
            isScrolled
              ? "border border-white/40 bg-white/80 shadow-lg backdrop-blur-md"
              : "border border-transparent bg-transparent"
          }`}
        />
      </div>

      <div className="relative flex w-full max-w-[1440px] items-center justify-between px-6 sm:px-8 md:px-12 lg:px-12 xl:px-section-x">
        <Link
          href="#home"
          onClick={() => handleNavClick("#home")}
          className="py-2 text-[18px] font-normal text-text transition-colors hover:text-primary"
        >
          Christiana Omole
        </Link>

        {/* Desktop & Tablet Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-10 md:flex lg:gap-14 xl:gap-20 min-[1400px]:gap-[118px]"
        >
          {navLinks.map((link) => {
            const isActive = activeHash === link.href;

            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => handleNavClick(link.href)}
                className={`relative py-2 text-[18px] transition-colors duration-200 ${
                  isScrolled
                    ? isActive
                      ? "font-semibold text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary after:content-['']"
                      : "font-normal text-text hover:text-primary"
                    : isActive
                      ? "font-semibold text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary after:content-[''] lg:text-white lg:after:bg-white"
                      : "font-normal text-text hover:text-primary lg:text-white lg:hover:text-white/80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          type="button"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="cursor-pointer rounded-md p-2 text-text md:hidden"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-1/2 mt-2 w-[90%] -translate-x-1/2 rounded-xl border border-border bg-white/95 p-4 shadow-lg backdrop-blur-md md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeHash === link.href;

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleNavClick(link.href)}
                    className={`rounded-md px-3 py-2 text-[18px] transition-colors ${
                      isActive
                        ? "bg-primary/10 font-semibold text-primary"
                        : "font-normal text-text hover:bg-background hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
