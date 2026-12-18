import pdfInfo from "./pdf-info.json";

/**
 * Public site configuration.
 *
 * `url` is used for canonical links, Open Graph metadata, robots.txt and
 * sitemap.xml. Update it once the Cloudflare Pages project is created, or set
 * NEXT_PUBLIC_SITE_URL in the Pages build environment variables. Anything
 * below is verified from the local project sources, the PDF portfolio, or the
 * author's Git identity — do not add links that do not resolve.
 */
export const siteConfig = {
  name: "Farhan Nur Hakim",
  nickname: "Hakim",
  role: "Fullstack Web Developer & Backend Engineer",
  shortRole: "Fullstack & Backend Engineer",
  description:
    "Farhan Nur Hakim builds fullstack web and backend systems and provides IT support and on-site infrastructure for hotel operations.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://farhan-nur-hakim.pages.dev",
  email: "farhanz.nh.13@gmail.com",
  phone: "+62 821-1915-1861",
  github: "https://github.com/echestratus",
  linkedin: "https://www.linkedin.com/in/farhan-nur-hakim/",
  location: "Kota Tasikmalaya, West Java, Indonesia",
  shortLocation: "Indonesia",
  employer: "PT EGI Resources",
  portrait: {
    src: "/images/profile/farhan-nur-hakim-800.webp",
    smallSrc: "/images/profile/farhan-nur-hakim-400.webp",
    width: 800,
    height: 1067,
  },
} as const;

const documents = [
  { id: "combined", title: "Resume + portfolio", description: "One PDF", suffix: "Resume-and-Portfolio" },
  { id: "resume", title: "Resume", description: "ATS-friendly", suffix: "Resume" },
  { id: "portfolio", title: "Portfolio", description: "Case studies", suffix: "Portfolio" },
] as const;

export const pdfDownloads = documents.map(({ id, title, description, suffix }) => {
  const { pages, bytes } = pdfInfo[id];
  const filename = `Farhan-Nur-Hakim-${suffix}.pdf`;
  return {
    id, title, description, pages, filename,
    href: `/${filename.toLowerCase()}`,
    size: bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.ceil(bytes / 1000)} KB`,
  };
});

export const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/projects/" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
] as const;
