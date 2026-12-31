export type SocialFormat = 'square' | 'story';
export type EditorialSocialSubject = 'carte-noire' | 'rituel' | 'duo' | 'mois-inde';

export function bookSocialPath(slug: string, format: SocialFormat): string {
  return `/social/${format}/${slug}.png`;
}

export function bookBadgePath(slug: string): string {
  return `/social/badge/${slug}.png`;
}

export function editorialSocialPath(subject: EditorialSocialSubject, format: SocialFormat): string {
  return `/social/editorial/${subject}-${format}.png`;
}
