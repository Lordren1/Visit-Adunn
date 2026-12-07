
import PageHero from "../components/hero/PageHero";
import GallerySections from "../components/gallery/GallerySections";

export const metadata = {
  title: "Gallery | Visit Adun",
  description:
    "Explore photos of the natural surroundings, dining, wellness, and experiences at Visit Adun.",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHero
        image="/images/gallery/gallery-1.jpg"
        eyebrow="Explore Our Gallery"
        title="A Visual Journey Through Adun."
        description="Discover the scenery, atmosphere, and experiences that make every visit memorable."
        position="center"
      />

      <GallerySections />
    </main>
  );
}