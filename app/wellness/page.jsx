
import PageHero from "../components/hero/PageHero";
import WellnessSections from "../components/wellness/WellnessSections";

export const metadata = {
  title: "Wellness & Relaxation | Visit Adun",
  description:
    "Discover relaxation, wellness and massage experiences at Visit Adun.",
};

export default function WellnessPage() {
  return (
    <main>
      <PageHero
        image="/images/experiences/wellness.jpg"
        eyebrow="Rest & Rejuvenate"
        title={
          <>
            Rediscover the Art
            <span className="block text-accent">
              of Relaxation.
            </span>
          </>
        }
        description="Step away from the everyday, slow down and make time for yourself at Visit Adun."
      />

      <WellnessSections />
    </main>
  );
}
