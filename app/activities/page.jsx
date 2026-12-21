
import PageHero from "../components/hero/PageHero";
import ActivitiesSections from "../components/activities/ActivitiesSections";

export const metadata = {
  title: "Activities | Visit Adun",
  description:
    "Explore outdoor experiences, natural surroundings and memorable activities at Visit Adun.",
};

export default function ActivitiesPage() {
  return (
    <main>
      <PageHero
        image="/images/experiences/activities.jpg"
        eyebrow="Explore More"
        title={
          <>
            Discover More.
            <span className="block text-accent">
              Experience Adun.
            </span>
          </>
        }
        description="Step outside your routine, explore your surroundings and make every moment count."
      />

      <ActivitiesSections />
    </main>
  );
}
