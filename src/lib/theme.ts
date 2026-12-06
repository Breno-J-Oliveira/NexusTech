import type { CSSProperties } from "react";
import type { Project } from "../content/types";

export function themeStyle({ bg, surface, accent }: Project["theme"]): CSSProperties {
  return { "--bg": bg, "--surface": surface, "--accent": accent } as CSSProperties;
}
