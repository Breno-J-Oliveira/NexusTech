import type { MetadataRoute } from "next";
import { projects } from "../content";
import { absoluteUrl, projectPath } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projetos/", "/equipe/", "/sobre/", ...projects.map(({ slug }) => projectPath(slug))]
    .map((route) => ({ url: absoluteUrl(route) }));
}
