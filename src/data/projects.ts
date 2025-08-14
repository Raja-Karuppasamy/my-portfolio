// src/data/projects.ts

export type Project = {
  title: string;
  description: string;
  image: string;
  link: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description: "A modern web app built with Next.js.",
    image: "/images/project1.jpg",
    link: "#",
  },
  {
    title: "Project Two",
    description: "Creative design and smooth UX.",
    image: "/images/project2.jpg",
    link: "#",
  },
  {
    title: "Project Three",
    description: "AI-powered project showcase.",
    image: "/images/project3.jpg",
    link: "#",
  },
  {
    title: "Project Four",
    description: "Responsive and elegant UI.",
    image: "/images/project4.jpg",
    link: "#",
  },
  {
    title: "Project Five",
    description: "High-performance server-side app.",
    image: "/images/project5.jpg",
    link: "#",
  },
  {
    title: "Project Six",
    description: "E-commerce template for selling online.",
    image: "/images/project6.jpg",
    link: "#",
  },
  {
    title: "Domain Marketplace",
    description: "Buy my premium domains.",
    image: "/images/domains.jpg",
    link: "#",
  },
  {
    title: "UI Kit Showcase",
    description: "Design system and component library.",
    image: "/images/project7.jpg",
    link: "#",
  },
  {
    title: "Open Source Tools",
    description: "Free tools I built for developers.",
    image: "/images/project8.jpg",
    link: "#",
  },
];
