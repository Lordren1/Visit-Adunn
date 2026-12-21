'use client';

import Header from "./components/layout/header/Header";
import Footer from "./components/layout/Footer";
import { usePathname } from "next/navigation";


export default function Provider({ children }) {
  const pathname = usePathname();

  const isDashboard = pathname.startsWith("/dashboard");

  if (isDashboard) {
    return children;
  }

  return (
    <>
    <Header />
      {children}
    <Footer />
    </>
  );
}