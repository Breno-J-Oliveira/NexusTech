import type { MetadataRoute } from "next";
import { projects } from "../content";
import { members, memberPath } from "../content/members";
import { absoluteUrl, projectPath } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projetos/", "/equipe/", "/sobre/", "/como-foi-feito/", ...projects.map(({ slug }) => projectPath(slug)), ...members.map(({ id }) => memberPath(id))]
    .map((route) => ({ url: absoluteUrl(route) }));
}
