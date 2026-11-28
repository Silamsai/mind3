import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";
import "./styles.css";

const router = createRouter({ routeTree, scrollRestoration: true });

// index.html carries default SEO tags for crawlers that don't run JavaScript (e.g. link previews).
// Once the app runs, each page sets its own, so drop the defaults to avoid duplicates.
document.querySelectorAll("[data-default-seo]").forEach((el) => el.remove());

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
