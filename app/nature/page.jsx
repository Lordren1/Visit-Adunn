import PageHero from "../components/hero/PageHero";
import NatureSections from "../components/nature/NatureSections";


export const metadata = {
  title: "Nature & Lake | Visit Adun",
  description:
    "Discover the natural surroundings, lake scenery and peaceful atmosphere of Visit Adun.",
};

export default function NaturePage() {
  return (
    <main>
      <PageHero
        image="/images/experiences/nature.jpg"
        eyebrow="Connect With Nature"
        title={
          <>
            Discover the Beauty
            <span className="block text-accent">of Adun.</span>
          </>
        }
        description="Take in the scenery, enjoy the greenery and experience a refreshing connection with nature."
      />

      <NatureSections />
    </main>
  )
}