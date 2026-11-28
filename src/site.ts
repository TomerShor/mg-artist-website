export const site = {
  artist: 'Michal Goldberg',
  description:
    'Abstract oil paintings by Michal Goldberg. Browse the work and ask about available paintings.',
  email: 'hello@example.com',
  instagram: '', // e.g. 'https://www.instagram.com/username'
  // Free key from https://web3forms.com — enter the email address inquiries should go to.
  // It is safe to commit: it can only send messages to that one address.
  web3formsKey: '',
};

/** Prefixes a site path with the configured base path (needed on GitHub Pages project sites). */
export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
