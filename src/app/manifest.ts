import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MoodFlow",
    short_name: "MoodFlow",
    description:
      "A private diary and mood journal for the things that are hard to explain.",
    start_url: "/",
    display: "standalone",
    background_color: "#F1E5D9",
    theme_color: "#A86F68",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
