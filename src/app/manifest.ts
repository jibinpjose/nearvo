import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nearvo — Kerala Classifieds & Local Services",
    short_name: "Nearvo",
    description:
      "Everything Nearby. All in One Place. Hyperlocal classifieds and services across Kerala.",
    start_url: "/",
    display: "standalone",
    background_color: "#040D33",
    theme_color: "#040D33",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
