import { components, gallery, home, type PlainPage } from "./pages";

export const getTitle = (title: string) => `${title} · ${home.title}`;

/** The title in the browser tab, search results and link previews. It says "React", because people search for that. */
export function getPageTitle({ slug, title }: PlainPage) {
  if (slug === home.slug) return `${home.title}: accessible React components for Tailwind CSS`;
  if (slug === gallery.slug) return getTitle("React components");
  if (components.some((page) => page.slug === slug)) return getTitle(`React ${title} component`);
  return `${getTitle(title)} for React`;
}
