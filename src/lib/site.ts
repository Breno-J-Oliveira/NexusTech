import type { Metadata } from "next";

const publicUrl = process.env.NEXT_PUBLIC_SITE_URL || "";
const parsedUrl = publicUrl ? new URL(publicUrl) : undefined;
export const basePath = parsedUrl?.pathname.replace(/\/+$/, "") ?? "";
const origin = parsedUrl?.origin ?? "http://localhost:3000";
export const sitePath = (route: string) => `${basePath}${route}`;
export const absoluteUrl = (route: string) => `${origin}${sitePath(route)}`;
export const github = "https://github.com/Breno-J-Oliveira";
export const linkedin = "https://www.linkedin.com/in/breno-j-oliveira-672619352/";
export const projectPath = (slug: string) => `/projetos/${slug}/`;

export function pageMetadata(title: string, description: string, route: string, image = "/media/social.jpg"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(route) },
    openGraph: {
      title, description, url: absoluteUrl(route), locale: "pt_BR", type: "website", siteName: "NexusTech",
      images: [{ url: absoluteUrl(image), width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [absoluteUrl(image)] },
  };
}
