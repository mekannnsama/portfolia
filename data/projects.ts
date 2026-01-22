export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  image?: string; // /public доторх зураг
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "sunset-series",
    title: "Sunset Series",
    description: "A small visual collection exploring warm tones and minimal composition.",
    tags: ["Photography", "Editing"],
    image: "/projects/sample-1.jpg",
  },
  {
    slug: "preset-pack-01",
    title: "Preset Pack 01",
    description: "Soft & warm preset style designed for natural light shots.",
    tags: ["Presets", "Lightroom"],
    image: "/projects/sample-2.jpg",
  },
  {
    slug: "postcard-set",
    title: "Postcard Set",
    description: "Postcard designs inspired by city walks and textures.",
    tags: ["Print", "Design"],
    image: "/projects/sample-3.jpg",
  },
];
