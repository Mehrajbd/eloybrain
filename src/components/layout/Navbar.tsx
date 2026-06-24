"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Brain, ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-eb-dark/90 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/20"
          : "bg-transparent"
      )}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-eb-purple flex items-center justify-center">
              <Brain className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">
              ELOYBRAIN
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <div 
                key={link.label} 
                className="relative group"
                onMouseEnter={() => setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-eb-lime transition-all duration-300 uppercase tracking-wider py-8"
                >
                  {link.label}
                  {link.dropdown && (
                    <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", activeDropdown === link.label && "rotate-180")} />
                  )}
                </Link>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {link.dropdown && activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 w-56 p-4 bg-eb-card border border-white/5 rounded-2xl shadow-2xl shadow-black/50 backdrop-blur-xl"
                    >
                      <div className="space-y-2">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            className="block px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-eb-lime hover:bg-white/5 rounded-xl transition-all"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
             <Link href="/auth/signup">
              <Button variant="outline" size="md" className="rounded-full border-eb-lime/50 text-eb-lime px-8 font-bold hover:bg-eb-lime hover:text-black">
                REGISTER
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="primary" size="md" className="rounded-full px-8 font-bold">
                LOGIN
              </Button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="lg:hidden bg-eb-dark/98 backdrop-blur-xl border-b border-white/5"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <div key={link.label}>
                    <Link
                    href={link.href}
                    className="text-slate-300 hover:text-eb-lime font-bold uppercase tracking-widest text-sm py-2 block"
                    onClick={() => !link.dropdown && setMenuOpen(false)}
                    >
                    {link.label}
                    </Link>
                    {link.dropdown && (
                        <div className="pl-4 mt-2 space-y-2 border-l border-white/10">
                            {link.dropdown.map(item => (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    className="block text-slate-500 text-xs py-1"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
              ))}
              <div className="flex flex-col gap-3 pt-4">
                <Link href="/auth/signup" onClick={() => setMenuOpen(false)}>
                  <Button variant="outline" size="md" fullWidth>
                    REGISTER
                  </Button>
                </Link>
                <Link href="/auth/login" onClick={() => setMenuOpen(false)}>
                  <Button variant="primary" size="md" fullWidth>
                    LOGIN
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
