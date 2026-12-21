
import PageHero from "../components/hero/PageHero";
import EventsSections from "../components/events/EventsSections";

export const metadata = {
  title: "Events & Gatherings | Visit Adun",
  description:
    "Discover a refreshing natural setting for celebrations, special gatherings, and memorable occasions at Visit Adun.",
};

export default function EventsPage() {
  return (
    <main>
      <PageHero
        image="/images/experiences/events.jpg"
        eyebrow="Celebrate at Adun"
        title="Make Every Gathering Meaningful."
        description="Bring people together, celebrate special moments, and create lasting memories in a refreshing natural setting."
        position="center"
      />

      <EventsSections />
    </main>
  );
}
