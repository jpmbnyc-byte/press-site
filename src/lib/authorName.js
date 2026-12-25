export const PUBLIC_AUTHOR_NAME = 'Jean Bobo';

// Older published essays still carry the previous byline in Base44.
// Normalize only the founder's aliases; never relabel a guest author.
export function publicAuthorName(name) {
  const value = typeof name === 'string' ? name.trim() : '';
  if (!value || /^(?:j\.?\s*p\.?|jean[\s-]+pierre|jean)\s+bobo$/i.test(value)) {
    return PUBLIC_AUTHOR_NAME;
  }
  return value;
}
