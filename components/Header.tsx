"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, Lock } from "lucide-react";

interface HeaderProps {
  settings: {
    resumePdfUrl?: string;
  };
}

export default function Header({ settings }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Projects", path: "/#projects" },
    { name: "Experience", path: "/#experience" },
    { name: "Skills", path: "/#skills" },
    { name: "Contact", path: "/#contact" },
  ];

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-24 items-center justify-between px-6 md:px-12">
        {/* Brand Group (Larger fonts requested) */}
        <Link href="/" onClick={handleLogoClick} className="flex items-center space-x-4 group">
          <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center font-serif text-base font-semibold tracking-wider transition-transform duration-500 group-hover:rotate-[360deg] border border-border shadow-sm">
            SC
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg md:text-2xl tracking-[0.08em] font-normal text-foreground leading-tight">
              Sarmishtha Singh Chauhan
            </span>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-muted-foreground font-light mt-0.5">
              Architectural Portfolio
            </span>
          </div>
        </Link>
        
        {/* Desktop Navigation (Pill shape anchor tags) */}
        <nav className="hidden md:flex items-center space-x-2 text-xs tracking-[0.18em] uppercase font-medium text-muted-foreground">
          {navLinks.map((link) => {
            return (
              <a
                key={link.path}
                href={link.path}
                className="px-4 py-2 rounded-full border border-transparent hover:bg-foreground/5 hover:text-foreground transition-all duration-300"
              >
                {link.name}
              </a>
            );
          })}
          
          {/* Resume PDF Link (Black solid tag) */}
          {settings.resumePdfUrl && (
            <a
              href={settings.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-4 inline-flex items-center space-x-1.5 bg-foreground text-background hover:bg-foreground/90 px-4 py-2 rounded-full border border-foreground transition-all duration-300 font-semibold text-[11px]"
            >
              <Download className="h-3 w-3" />
              <span>Resume</span>
            </a>
          )}

          {/* Admin CMS Access Icon */}
          <Link
            href="/admin"
            className="ml-2 p-2.5 rounded-full border border-border/40 hover:bg-foreground/5 hover:text-foreground transition-all duration-300 text-muted-foreground flex items-center justify-center"
            title="Admin CMS"
          >
            <Lock className="h-3.5 w-3.5" />
          </Link>
        </nav>
        
        {/* Mobile Menu Icon */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-foreground focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-border/40 bg-background/95 backdrop-blur-lg px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3 text-xs tracking-[0.18em] uppercase font-medium">
            {navLinks.map((link) => {
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-2.5 rounded-full text-muted-foreground hover:text-foreground"
                >
                  {link.name}
                </a>
              );
            })}
            
            {settings.resumePdfUrl && (
              <a
                href={settings.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center justify-center space-x-2 bg-foreground text-background px-4 py-2.5 rounded-full text-[11px] font-semibold"
              >
                <Download className="h-3 w-3" />
                <span>Resume (PDF)</span>
              </a>
            )}

            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center space-x-2 border border-border/60 text-muted-foreground hover:text-foreground px-4 py-2.5 rounded-full text-[11px] font-semibold"
            >
              <Lock className="h-3 w-3" />
              <span>Admin CMS</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
