import type { EvolvingLibraryProps } from './library-model';

/**
 * Trouve les props sérialisées sur le composant ou son conteneur commun.
 * Une page peut ainsi partager une seule copie du catalogue entre plusieurs
 * panneaux au lieu de la dupliquer dans chaque attribut HTML.
 */
export function findSerializedLibraryProps(outer: HTMLElement): string | undefined {
  let current: HTMLElement | null = outer;
  while (current) {
    const serialized = current.dataset.libraryProps;
    if (serialized) return serialized;
    current = current.parentElement;
  }
  return undefined;
}

/** Parse les props communes et donne à chaque panneau son propre préfixe d'ID. */
export function parseLibraryProps(outer: HTMLElement): EvolvingLibraryProps | null {
  const serialized = findSerializedLibraryProps(outer);
  if (!serialized) return null;
  try {
    const props = JSON.parse(serialized) as EvolvingLibraryProps;
    if (!Array.isArray(props.books) || !Array.isArray(props.reviews) || !props.source) return null;
    const instanceId = outer.dataset.instanceId ?? '';
    return /^[A-Za-z0-9_-]{1,120}$/.test(instanceId)
      ? { ...props, instanceId }
      : props;
  } catch {
    return null;
  }
}
