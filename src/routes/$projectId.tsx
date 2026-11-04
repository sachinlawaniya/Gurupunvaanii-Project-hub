import { createFileRoute } from "@tanstack/react-router";
import { IndexComponent } from "./index";

export const Route = createFileRoute("/$projectId")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "googlebot", content: "noindex, nofollow" },
      { title: "Ernika — Project Experience Center" },
      {
        name: "description",
        content:
          "Explore the Ernika project: live inventory, proximity, renders, 3D walkthrough, master plan, brochure and testimonials in one immersive viewer.",
      },
      { property: "og:site_name", content: "Guru Punvaanii Properties" },
      { property: "og:title", content: "Ernika — Project Experience Center" },
      {
        property: "og:description",
        content:
          "Inventory, proximity, renders, 3D video, master plan, brochure and testimonials — all in one screen.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKjf-qDKnyxxFRAShp81eaURdeCKklC4bR7-tnsMVPBho89-1fY27Tw&s=10" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Ernika — Project Experience Center" },
      {
        name: "twitter:description",
        content:
          "Inventory, proximity, renders, 3D video, master plan, brochure and testimonials — all in one screen.",
      },
      { name: "twitter:image", content: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKjf-qDKnyxxFRAShp81eaURdeCKklC4bR7-tnsMVPBho89-1fY27Tw&s=10" },
    ],
  }),
  component: IndexComponent,
});
