
import Image from "next/image";
import Link from "next/link";

export default function Logo({ sticky = false, isSidebar = false }) {
  return (
    <Link
      href="/"
      aria-label="Visit Adun homepage"
      className="group flex shrink-0 items-center gap-2.5"
    >
      {/* Logo Image */}
      <div className="relative h-11 w-11 overflow-hidden transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
        <Image
          src="/images/logo/logo.png"
          alt="Visit Adun logo"
          fill
          priority
          sizes="48px"
          className="w-[45px] h-[45px] object-contain rounded-xl shadow-md border border-white/10"
            
        />
      </div>

      {/* Brand Name - Always Visible */}
      <span
        className={`font-heading text-xl font-semibold tracking-tight transition-colors duration-300 ${
          sticky || isSidebar ? "text-background" : "text-white"
        }`}
      >
        Visit <span className="text-accent">Adun</span>
      </span>
    </Link>
  );
}
