"use client";

import { Button } from "@/components/ui/button";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import {
  OrganizationSwitcher,
  Show,
  SignInButton,
  SignUpButton,
  useAuth,
  UserButton,
} from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "#product", label: "Product" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
] as const;

export const SiteHeader = () => {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const isLandingPage = pathname === "/";
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuButtonRef = useRef<HTMLButtonElement | null>(null);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (
        mobileMenuRef.current?.contains(event.target) ||
        mobileMenuButtonRef.current?.contains(event.target)
      ) {
        return;
      }

      setIsMobileMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown, true);
    return () =>
      document.removeEventListener("pointerdown", handlePointerDown, true);
  }, [isMobileMenuOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-20 flex items-center justify-between h-20 gap-4 px-4 border-b border-white/6 bg-background/70 backdrop-blur-md sm:px-6 lg:px-10"
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMobileMenu();
      }}
    >
      <Link
        href={isSignedIn && !isLandingPage ? "/dashboard" : "/"}
        className="flex items-center shrink-0"
      >
        <Image
          src="/brand/logo_navbar.png"
          alt="Outpost"
          width={314}
          height={160}
          className="w-auto h-8 sm:h-9 lg:h-10"
          priority
        />
      </Link>

      {isLandingPage && (
        <nav className="items-center justify-center flex-1 hidden gap-6 text-sm text-muted-foreground lg:flex xl:gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}

      <div className="items-center hidden gap-3 ml-auto shrink-0 lg:flex">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button size="sm">Get started</Button>
          </SignUpButton>
        </Show>

        <Show when="signed-in">
          <OrganizationSwitcher
            afterCreateOrganizationUrl={"/dashboard"}
            afterSelectOrganizationUrl={"/dashboard"}
          />

          {isLandingPage && (
            <Button asChild size="sm">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
          )}
          <UserButton />
        </Show>
      </div>

      <div className="flex items-center gap-2 ml-auto shrink-0 lg:hidden">
        <Show when="signed-in">
          <UserButton />
        </Show>
        <Button
          ref={mobileMenuButtonRef}
          type="button"
          variant="ghost"
          size="icon-lg"
          className="border size-10 rounded-xl border-white/10 bg-white/5 hover:bg-white/10"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-site-menu"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          <span className="relative grid size-5 place-items-center">
            <RiMenuLine
              aria-hidden="true"
              className={`absolute size-5 transition-[opacity,transform] duration-200 ${
                isMobileMenuOpen
                  ? "rotate-90 scale-50 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <RiCloseLine
              aria-hidden="true"
              className={`absolute size-5 transition-[opacity,transform] duration-200 ${
                isMobileMenuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-50 opacity-0"
              }`}
            />
          </span>
        </Button>
      </div>

      <div
        ref={mobileMenuRef}
        id="mobile-site-menu"
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`absolute inset-x-0 top-full overflow-y-auto border-b border-white/10 bg-background/95 px-4 shadow-xl backdrop-blur-xl transition-[max-height,opacity,transform] duration-300 ease-out motion-reduce:transition-none sm:px-6 lg:hidden ${
          isMobileMenuOpen
            ? "max-h-[calc(100svh-4.5rem)] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-7xl">
          {isLandingPage && (
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1 py-3 border-b border-white/10"
            >
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={closeMobileMenu}
                  className="px-3 py-3 text-sm transition-colors rounded-lg text-muted-foreground hover:bg-white/5 hover:text-foreground"
                >
                  {label}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex flex-col gap-3 py-4">
            <Show when="signed-out">
              <SignInButton mode="modal">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={closeMobileMenu}
                >
                  Sign in
                </Button>
              </SignInButton>
              <SignUpButton mode="modal">
                <Button size="lg" className="w-full" onClick={closeMobileMenu}>
                  Get started
                </Button>
              </SignUpButton>
            </Show>

            <Show when="signed-in">
              <OrganizationSwitcher
                afterCreateOrganizationUrl={"/dashboard"}
                afterSelectOrganizationUrl={"/dashboard"}
              />
              {isLandingPage && (
                <Button asChild size="lg" className="w-full">
                  <Link href="/dashboard" onClick={closeMobileMenu}>
                    Dashboard
                  </Link>
                </Button>
              )}
            </Show>
          </div>
        </div>
      </div>
    </header>
  );
};
