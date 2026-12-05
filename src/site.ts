const artist = 'מיכל גולדברג';
const tagline = 'בין צבע, חומר ונפש';

export const site = {
  artist,
  tagline,
  title: `${artist} – ${tagline}`,
  description: 'יצירתה של מיכל גולדברג משלבת ציור מופשט, צבעוניות עשירה, עבודה בחומר והתבוננות בעולם הרגש.',
  email: 'arnong69@gmail.com',
  instagram: 'https://www.instagram.com/michal.g.art/',
  instagramHandle: '@michal.g.art',
  // Free key from https://web3forms.com — enter the email address inquiries should go to.
  // It is safe to commit: it can only send messages to that one address.
  web3formsKey: '26cefa3a-d7f7-442f-b055-0f5736ebdcbb',
};

/** Prefixes a site path with the configured base path (needed on GitHub Pages project sites). */
export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
