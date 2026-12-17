import { CASE_RECORDS } from './case-studies-data.js?v=20261216-v59.86';

export const DETAIL_PROJECTS = [...CASE_RECORDS].sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
export const FEATURED_PROJECT_BY_SLUG = new Map(DETAIL_PROJECTS.map((project) => [project.slug, project]));

export const projectPath = (slug) => `projects/${encodeURIComponent(slug)}/`;
export const projectIndexPath = (slug) => `?case=${encodeURIComponent(slug)}#work`;
