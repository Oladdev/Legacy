export interface Project {
  title: string;
  img: string;
  category: 'Logo' | 'Flyer';
  brand?: string;
}

import { PROJECTS_DATA } from './projects-data';

export const PROJECTS: Project[] = PROJECTS_DATA as Project[];
