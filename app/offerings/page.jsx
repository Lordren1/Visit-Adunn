import PageHero from "../components/hero/PageHero";
import OfferingsSections from "../components/offerings/OfferingsSections";



export const metadata = {
  title: "Offerings | Visit Adun",
  description:
    "Discover the nature, dining, wellness and getaway experiences available at Visit Adun.",
};

export default function ExperiencesPage() {
  return (
    <main>
      <PageHero
        image="/images/hero/adun-experience.jpg"
        eyebrow="Discover Visit Adun"
        title={
          <>
            Experiences Worth
            <span className="block text-accent">Remembering</span>
          </>
        }
        description="Step away from the everyday and discover a place where nature, relaxation, good food and memorable moments come together."
      />

      <OfferingsSections />
    </main>
  );
}
