import { SITE_URL } from "./site";

interface Contributor {
  id: string;
  type: "Organization" | "Person";
  name: string;
  byline: string;
  url?: string;
}

export const contributors = {
  "talva-team": {
    id: `${SITE_URL}/#organization`,
    type: "Organization",
    name: "Talva",
    byline: "the Talva team",
    url: `${SITE_URL}/about`,
  },
} satisfies Record<string, Contributor>;

export type ContributorId = keyof typeof contributors;

export function getContributor(id: ContributorId): Contributor {
  return contributors[id];
}
