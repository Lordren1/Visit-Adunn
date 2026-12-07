import AdunEscapeSections from "../components/adun-escape/AdunEscapeSection";
import PageHero from "../components/hero/PageHero";



export const metadata = {
  title: "Adun Escape | Visit Adun",
  description:
    "Take a break from everyday life and enjoy a refreshing getaway at Visit Adun.",
};

export default function AdunEscapePage() {
  return (
    <main>
      <PageHero
        image="/images/experiences/escape.jpg"
        eyebrow="Your Perfect Escape"
        title={
          <>
            Escape the Ordinary.
            <span className="block text-accent">Experience Adun.</span>
          </>
        }
        description="Step away from your routine, reconnect with nature and make time for moments that matter."
      />

      <AdunEscapeSections />
    </main>
  )
}