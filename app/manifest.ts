import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Swastik Consultancy",
    short_name: "Swastik",
    description: "Independent guidance for schools on CBSE affiliation and school development.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#183568",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
