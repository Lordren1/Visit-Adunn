import PageHero from "../components/hero/PageHero";
import VisitSections from "../components/visit/VisitSections";

export const metadata = {
  title: "Plan Your Visit | Visit Adun",
  description: 
    "Find Visit Adun in Iworo, Badagry, Lagos State, and explore location information to help plan your visit.",
};

export default function VisitPage() {
  return (
    <main>
     <PageHero
        image="/images/hero/adun-experience.jpg"
        eyebrow="Plan Your Visit"
        title={
          <>
            Your Escape
            <span className="block text-accent">Begins Here</span>
          </>
        }
        description="Planning a visit to Adun? Find our location, explore the surrounding area and start planning your journey."
      />

       <VisitSections />
    </main>
  )
}