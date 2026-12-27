import {
  BiEnvelope,
  BiLogoGithub,
  BiBookBookmark,
  BiBarChartAlt2,
} from "react-icons/bi";

export const socialLinks = [
  {
    id: 1,
    name: "GitHub",
    url: "https://github.com/DucKhoa-014",
    icon: BiLogoGithub,
    status: "social",
  },
  {
    id: 2,
    name: "Email",
    url: "mailto:duckhoa014@gmail.com",
    icon: BiEnvelope,
    status: "social",
  },
  {
    id: 3,
    name: "GitHub Projects",
    url: "https://github.com/DucKhoa-014?tab=repositories",
    icon: BiBarChartAlt2,
    status: "publication",
  },
  {
    id: 4,
    name: "ICMMBI Conference Papers",
    url: "/about#conference-research",
    icon: BiBookBookmark,
    status: "publication",
  },
];
