'use client';



import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
/* import headerData from "./navigation/Menudata"; */
import HeaderLinks from "./navigation/HeaderLink";
import Link from "next/link";
import { Icon } from "@iconify/react";
import MobileHeaderLinks from "./navigation/MobileHeaderLink";
import headerData from "./navigation/Menudata";


export default function Header() {
  const [sticky, setSticky] = useState(false);
  const [navbarOpen, setNavbarOpen] = useState(false);

  const pathname = usePathname();

  //Only the homepage starts with a transparent header.
  const isHomePage = pathname === "/";
  const solidHeader = !isHomePage || sticky;

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setNavbarOpen(false);
  }, [pathname]);

  // Prevent background scrolling while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = navbarOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [navbarOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          solidHeader
            ? "border-border bg-background/95 shadow-sm backdrop-blur-md"
            : "border-white/10 bg-transparent"
        }`}
      >
        <div className="max-padd-container flex h-[76px] items-center justify-between">
          {/* Brand */}
          <Logo sticky={solidHeader} />

          {/* Desktop Navigation */}
          <nav className="hidden h-full items-center gap-6 lg:flex xl:gap-8">
            {headerData.map((item) => (
              <HeaderLinks
                key={item.href}
                item={item}
                sticky={solidHeader}
              />
            ))}
          </nav>

          {/* Desktop CTA and Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="lg:inline-flex items-center justify-center rounded-full border border-primary px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
            >
              Admin
            </Link>

            <Link
              href="/visit"
              className="btn-accent !text-white hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold sm:inline-flex"
            >
              Plan Your Visit
              <Icon icon="lucide:arrow-up-right" width={18} />
            </Link>

            <button
              type="button"
              onClick={() => setNavbarOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={navbarOpen}
              className={`rounded-lg p-2 transition-colors lg:hidden ${
                solidHeader
                  ? "text-primary hover:bg-primary/10"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <Icon icon="lucide:menu" width={27} height={27} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 lg:hidden ${
          navbarOpen
            ? "visible opacity-100"
            : "invisible opacity-0"
        }`}
        onClick={() => setNavbarOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[88%] max-w-[390px] flex-col overflow-y-auto bg-primary px-6 py-6 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          navbarOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
        aria-hidden={!navbarOpen}
      >
        {/* Drawer Header */}
        <div className="mb-8 flex items-center justify-between">
          <Logo sticky={true}  isSidebar={true}/>

          <button
            type="button"
            onClick={() => setNavbarOpen(false)}
            aria-label="Close navigation menu"
            className="rounded-lg p-2 text-background transition-colors hover:bg-white/10"
          >
            <Icon icon="lucide:x" width={26} height={26} />
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <nav className="flex-1">
          {headerData.map((item) => (
            <MobileHeaderLinks
              key={item.href}
              item={item}
              onNavigate={() => setNavbarOpen(false)}
            />
          ))}
        </nav>

        {/* Mobile CTA */}
        <div className="mt-8 border-t border-white/10 pt-6">
          <Link
            href="/visit"
            onClick={() => setNavbarOpen(false)}
            className="btn-accent flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold"
          >
            Plan Your Visit
            <Icon icon="lucide:arrow-up-right" width={19} />
          </Link>

          <p className="mt-5 text-center text-xs text-background/50">
            Experience nature. Discover Adun.
          </p>
        </div>
      </aside>
    </>
  );
}