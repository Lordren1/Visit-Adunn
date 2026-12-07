'use client';

import Header from "./components/layout/header/Header";
import Footer from "./components/layout/Footer";



export default function Provider({ children }) {

  return (
    <>
    <Header />
      {children}
    <Footer />
    </>
  );
}