"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Navegação principal"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/92 backdrop-blur-xl border-b border-gray-mid py-2.5 shadow-[0_2px_20px_rgba(0,0,0,0.04)]"
          : "bg-transparent py-4"
      )}
    >
      <div className="mx-auto max-w-[1200px] px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src={scrolled ? "/logo.png" : "/logo-white.png"}
            alt={SITE_NAME}
            width={40}
            height={40}
            className="h-9 w-9"
            priority
          />
          <span
            className={cn(
              "font-display font-bold text-[1.3rem] transition-colors duration-300",
              scrolled ? "text-dark-brand" : "text-white"
            )}
          >
            {SITE_NAME}
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "font-display font-medium text-[0.9rem] tracking-[0.02em] relative transition-colors duration-300",
                  "after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-brand after:transition-all after:duration-300",
                  "hover:text-blue-brand hover:after:w-full",
                  scrolled ? "text-text-brand" : "text-white/85"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/contato"
              className="inline-flex items-center bg-blue-brand text-white px-6 py-2.5 rounded-lg font-display font-semibold text-[0.9rem] transition-all duration-300 shadow-[0_4px_16px_rgba(0,135,205,0.3)] hover:bg-blue-dark hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(0,135,205,0.4)]"
            >
              Fale Conosco
            </Link>
          </li>
        </ul>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Abrir menu"
            >
              <Menu
                className={cn(
                  "h-6 w-6 transition-colors",
                  scrolled ? "text-dark-brand" : "text-white"
                )}
              />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-dark-brand border-dark-soft">
            <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
            <div className="flex flex-col gap-6 mt-12">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display font-medium text-lg text-white/80 hover:text-blue-brand transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contato"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center bg-blue-brand text-white px-6 py-3 rounded-lg font-display font-semibold transition-all hover:bg-blue-dark mt-4"
              >
                Fale Conosco
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
