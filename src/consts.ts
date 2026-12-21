import type { Site, Metadata, Social } from "./types";

export const SITE: Site = {
  name: "Coffey Vidzro",
  email: "coffey@vidzro.com",
  url: "https://vidzro.com",
};

export const HOME: Metadata = {
  title: "Coffey Vidzro — Product Engineer",
  description:
    "I'm Coffey Vidzro, a product engineer and founder of Kegryn, a carrier-grade runtime and zero-trust identity platform for deploying autonomous voice agents.",
};

export const ABOUT: Metadata = {
  title: "About Coffey Vidzro — Product Engineer",
  description: "Coffey Vidzro is a product engineer and founder of Kegryn, working on communications infrastructure, distributed systems, and autonomous voice agents.",
};

export const NOW: Metadata = {
  title: "Now | Coffey Vidzro",
  description: "What I'm focused on now.",
};

export const USES: Metadata = {
  title: "Uses | Coffey Vidzro",
  description: "The tools and technologies I use.",
};

export const WRITING: Metadata = {
  title: "Engineering Essays | Coffey Vidzro",
  description: "Essays on product engineering, distributed systems, telecommunications, and AI infrastructure.",
};

export const SOCIALS: Social[] = [
  {
    name: "twitter-x",
    href: "https://x.com/coffeyvidzro",
  },
  {
    name: "github",
    href: "https://github.com/coffeyvidzro",
  },
  {
    name: "linkedin",
    href: "https://www.linkedin.com/in/coffeyvidzro",
  },
  {
    name: "instagram",
    href: "https://www.instagram.com/coffeyvidzro",
  },
];
