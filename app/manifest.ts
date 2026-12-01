import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ZARODA Sports",
    short_name: "ZARODA Sports",
    description: "Championships, athletics meets and ball games for Kenyan schools: registration, fixtures, live results and medal tables.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0f1f45",
    theme_color: "#0f1f45",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
