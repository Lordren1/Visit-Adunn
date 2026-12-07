import DiningSections from "../components/dining/DiningSections";
import PageHero from "../components/hero/PageHero";

export const metadata = {
  title: "Dining | Visit Adun",
  description:
    "Discover the dining experience at Visit Adun, where good food, hospitality and memorable moments come together.",
};

export default function DiningPage() {
  return (
    <main>
      <PageHero
        image="/images/experiences/dining.jpg"
        eyebrow="A Taste of Adun"
        title={
          <>
            Good Food.
            <span className="block text-accent">
              Meaningful Moments.
            </span>
          </>
        }
        description="Discover the pleasure of sharing good food, enjoying great company and creating memorable moments at Visit Adun."
      />

      <DiningSections />
    </main>
  );
}
