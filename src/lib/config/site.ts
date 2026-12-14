export const SITE_NAME = 'NIFEUP';
export const SITE_LEGAL_NAME =
  'NIFEUP - Núcleo de Estudantes de Engenharia Informática da Faculdade de Engenharia da Universidade do Porto';
export const SITE_URL = 'https://nifeup.com';
export const SITE_DESCRIPTION =
  'Núcleo de Estudantes de Engenharia Informática da Faculdade de Engenharia da Universidade do Porto. Um grupo de estudantes a desenvolver para estudantes.';
export const OG_IMAGE_PATH = '/images/og_preview.png';

export const canonicalUrl = (path: string) => `${SITE_URL}${path}`;
export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

// Organization identity, used by the Schema.org structured data (src/lib/seo/json-ld.ts)
export const SITE_ALTERNATE_NAME = 'NIAEFEUP';
export const SITE_EMAIL = 'geral@nifeup.com';
export const SITE_TAX_ID = '519696743';
export const SITE_LOGO_PATH = '/images/logo_ni_background.png';
export const SITE_ADDRESS = {
  streetAddress: 'Sala B315, Rua Dr. Roberto Frias S/N',
  postalCode: '4200-465',
  addressLocality: 'Porto',
  addressCountry: 'PT'
};
export const PARENT_ORGANIZATION = {
  name: 'Faculdade de Engenharia da Universidade do Porto',
  alternateName: 'FEUP',
  url: 'https://fe.up.pt'
};
export const SOCIAL_PROFILES = [
  'https://www.instagram.com/ni.feup/',
  'https://twitter.com/nifeup',
  'https://www.tiktok.com/@ni.feup',
  'https://github.com/NIAEFEUP',
  'https://www.linkedin.com/company/nifeup'
];
