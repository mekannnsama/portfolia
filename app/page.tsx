// app/page.tsx
import SiteHeader from "@/components/SiteHeader";
// import GalleryGrid from "@/components/GalleryGrid";

const photos = [
  { id: "1", src: "/gallery/1.jpg", alt: "Tokyo night" },
  { id: "2", src: "/gallery/2.jpg", alt: "Street scene" },
  { id: "3", src: "/gallery/3.jpg", alt: "Sunset beach" },
  { id: "4", src: "/gallery/4.jpg", alt: "Rainy day" },
  { id: "5", src: "/gallery/5.jpg", alt: "City lights" },
  { id: "6", src: "/gallery/6.jpg", alt: "Ocean view" },
  { id: "7", src: "/gallery/7.jpg", alt: "Temple" },
  { id: "8", src: "/gallery/8.jpg", alt: "Night walk" },
  { id: "9", src: "/gallery/9.jpg", alt: "Neon signs" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      {/* <GalleryGrid photos={photos} /> */}
    </>
  );
}
