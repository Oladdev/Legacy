import {
  Palette,
  FileImage,
  Globe,
  Smartphone,
  Code,
  Youtube,
  Layers,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const SERVICES: Service[] = [
  {
    icon: Palette,
    title: "Logo Design",
    desc: "Memorable logos that define your brand identity.",
  },
  {
    icon: FileImage,
    title: "Flyer Design",
    desc: "Eye-catching flyers for events and promotions.",
  },
  {
    icon: Globe,
    title: "Web Design",
    desc: "Beautiful, responsive websites that convert.",
  },
  {
    icon: Code,
    title: "Web Development",
    desc: "Clean, performant code that powers your site.",
  },
  {
    icon: Smartphone,
    title: "App Design",
    desc: "Intuitive mobile app interfaces users love.",
  },
  {
    icon: Youtube,
    title: "YouTube Thumbnails",
    desc: "Thumbnails that boost clicks and views.",
  },
  {
    icon: Layers,
    title: "Branding",
    desc: "Complete brand identities from strategy to execution.",
  },
];
