import { projects } from '../data/projects';
import { slugifyProject } from '../data/projectCaseStudies';

const ROUTE_LABELS = {
  '/': 'HOME — INTO THE UNDERGROUND',
  '/about': 'ABOUT — DIGITAL IDENTITY',
  '/projects': 'PROJECTS — DIGITAL ARCHIVE',
  '/skills': 'SKILLS — TECHNICAL ARSENAL',
  '/experience': 'EXPERIENCE — FIELD EXPERIENCE',
  '/certifications': 'CERTIFICATIONS — SECURE VAULT',
  '/contact': 'CONTACT — SECURE CHANNEL',
  '/home': 'HOME — INTO THE UNDERGROUND',
};

function normalizeBase(value) {
  if (!value || value === '/') return '/';
  const withLeadingSlash = value.startsWith('/') ? value : `/${value}`;
  return withLeadingSlash.length > 1 ? withLeadingSlash.replace(/\/+$/, '') : '/';
}

export const BASE_PATH = normalizeBase(import.meta.env.VITE_BASE_URL || '/');

export function cleanPathname(pathname = '/') {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

function stripBase(pathname = '/') {
  const cleaned = cleanPathname(pathname);
  if (BASE_PATH === '/') return cleaned;
  if (cleaned === BASE_PATH) return '/';
  if (cleaned.startsWith(`${BASE_PATH}/`)) return cleanPathname(cleaned.slice(BASE_PATH.length));
  return null;
}

export function parseRouteTarget(value) {
  if (typeof value !== 'string' || !value) return null;
  let url;
  try {
    url = new URL(value, window.location.origin);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  const pathname = stripBase(url.pathname);
  if (pathname == null) return null;
  return {
    to: `${pathname}${url.search}${url.hash}`,
    pathname: cleanPathname(pathname),
    search: url.search,
    hash: url.hash,
  };
}

export function routeFromAnchor(anchor) {
  if (!anchor || anchor.tagName !== 'A') return null;
  if (anchor.hasAttribute('download')) return null;
  if (anchor.target && anchor.target !== '_self') return null;
  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('#') || /^(mailto:|tel:|javascript:)/i.test(href)) return null;
  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (url.origin !== window.location.origin) return null;
  return parseRouteTarget(url.href);
}

export function routeFromLocation(url = window.location) {
  return parseRouteTarget(url.href);
}

export function isModifiedClick(event) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

export function isSameRoute(target, current) {
  if (!target || !current) return false;
  return cleanPathname(target.pathname) === cleanPathname(current.pathname)
    && (target.search || '') === (current.search || '')
    && (target.hash || '') === (current.hash || '');
}

export function destinationLabel(target) {
  const route = typeof target === 'string' ? parseRouteTarget(target) : target;
  const pathname = route?.pathname || '';
  if (ROUTE_LABELS[pathname]) return ROUTE_LABELS[pathname];
  if (pathname.startsWith('/projects/')) {
    const slug = decodeURIComponent(pathname.slice('/projects/'.length));
    const project = projects.find((item) => slugifyProject(item.title) === slug);
    if (project) return `${project.title.toUpperCase()} — CASE FILE`;
  }
  return 'SIGNAL LOST';
}
