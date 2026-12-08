import type { Project } from '@/types/project';
import {
  PARENT_ORGANIZATION,
  SITE_ADDRESS,
  SITE_ALTERNATE_NAME,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LEGAL_NAME,
  SITE_LOGO_PATH,
  SITE_NAME,
  SITE_TAX_ID,
  SITE_URL,
  SOCIAL_PROFILES,
  absoluteUrl
} from '@/lib/config/site';

// Schema.org structured data (JSON-LD) so search engines and AI crawlers can identify
// NIFEUP and its projects. Validate with https://validator.schema.org/

/** Stable id of the organization, so other nodes (e.g. a project's author) can reference it */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: SITE_ALTERNATE_NAME,
    legalName: SITE_LEGAL_NAME,
    url: SITE_URL,
    logo: absoluteUrl(SITE_LOGO_PATH),
    description: SITE_DESCRIPTION,
    email: SITE_EMAIL,
    taxID: SITE_TAX_ID,
    address: { '@type': 'PostalAddress', ...SITE_ADDRESS },
    parentOrganization: { '@type': 'CollegeOrUniversity', ...PARENT_ORGANIZATION },
    sameAs: SOCIAL_PROFILES
  };
}

export function projectJsonLd(project: Project) {
  const toAbsolute = (url: string) => (url.startsWith('/') ? absoluteUrl(url) : url);
  const externalLinks = [project.github, ...project.links.map((link) => link.url)].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.description,
    url: absoluteUrl(`/projects/${project.slug}`),
    ...(project.image && { image: toAbsolute(project.image) }),
    ...(externalLinks.length && { sameAs: externalLinks }),
    author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL }
  };
}

/**
 * Renders a JSON-LD object as a <script> tag for {@html}. `<` is escaped so that text
 * inside the data (e.g. "</script>" in a description) can never close the tag early.
 */
export function jsonLdScript(data: object): string {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>`;
}
