// What search engines and link previews read, such as the sitemap and the structured data. Only the build uses this.
import { allPages, components, gallery, home, type PlainPage } from "./pages";
import { repositoryUrl, servedUrl } from "./site";

/** The one address of a page for search engines. `/button/` shows the same page as `/button`. */
export const getCanonicalUrl = ({ slug }: PlainPage) => `${servedUrl}/${slug}`;

/** Descriptions are also shown outside the website, where backticks do nothing. */
export const getPlainDescription = ({ description }: PlainPage) => description.replaceAll("`", "");

/** The image of a link preview, which `scripts/link-previews.mjs` makes. Apps need its whole address. */
export const getPreviewImage = ({ slug, title }: PlainPage) => ({
  file: `og/${slug || "home"}.png`,
  url: `${servedUrl}/og/${slug || "home"}.png`,
  width: 1200,
  height: 630,
  alt: slug === home.slug ? "React components with a friendly face, made with brifl UI" : `${title} in brifl UI`,
});

const escapeXml = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;");

// It has no dates of the last change, because the build does not know them. Google stops trusting dates that are wrong.
const getSitemap = () =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allPages.map((page) => `  <url><loc>${escapeXml(getCanonicalUrl(page))}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");

// The pages in `/preview/` stay allowed too. Search engines have to open them to see that they are `noindex`.
const getRobots = () =>
  [
    "# Every bot is welcome to read the whole website, including AI crawlers.",
    "User-agent: *",
    "Allow: /",
    "",
    `Sitemap: ${servedUrl}/sitemap.xml`,
    "",
  ].join("\n");

export const getSearchEngineFiles = (): Record<string, string> => ({
  "robots.txt": getRobots(),
  "sitemap.xml": getSitemap(),
});

// The parts that pages share. Pages point to them with `@id`, and each page also has their main properties,
// because search engines read one page at a time.
const author = {
  "@type": "Person",
  "@id": `${servedUrl}/#author`,
  name: "Oğuzhan Özcan",
  url: "https://github.com/ouzozcn",
};

const website = {
  "@type": "WebSite",
  "@id": `${servedUrl}/#website`,
  name: home.title,
  url: getCanonicalUrl(home),
};

const library = {
  "@type": "SoftwareSourceCode",
  "@id": `${servedUrl}/#library`,
  name: home.title,
  url: getCanonicalUrl(home),
  codeRepository: repositoryUrl,
};

/** The path to a page, from the home page. */
function getBreadcrumbs(page: PlainPage) {
  const isComponent = components.some(({ slug }) => slug === page.slug);
  const trail = [home, ...(isComponent ? [gallery] : []), page];
  return {
    "@type": "BreadcrumbList",
    "@id": `${getCanonicalUrl(page)}#breadcrumbs`,
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      item: getCanonicalUrl(item),
    })),
  };
}

function getNodes(page: PlainPage): object[] {
  const url = getCanonicalUrl(page);
  const description = getPlainDescription(page);

  if (page.slug === home.slug) {
    return [
      { ...website, alternateName: ["brifl", "briflui.dev"], description, inLanguage: "en", publisher: author },
      {
        ...library,
        description,
        programmingLanguage: "TypeScript",
        runtimePlatform: "React",
        license: "https://opensource.org/license/mit",
        isAccessibleForFree: true,
        author,
      },
    ];
  }

  const shared = {
    url,
    description,
    inLanguage: "en",
    isPartOf: website,
    breadcrumb: { "@id": `${url}#breadcrumbs` },
  };
  if (page.slug === gallery.slug) {
    return [
      {
        "@type": "CollectionPage",
        "@id": `${url}#page`,
        name: page.title,
        ...shared,
        about: library,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: components.length,
          itemListElement: components.map((component, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: component.title,
            url: getCanonicalUrl(component),
          })),
        },
      },
      getBreadcrumbs(page),
    ];
  }

  return [
    { "@type": "WebPage", "@id": `${url}#page`, name: page.title, ...shared },
    {
      "@type": "TechArticle",
      "@id": `${url}#article`,
      headline: page.title,
      description,
      inLanguage: "en",
      mainEntityOfPage: { "@id": `${url}#page` },
      about: library,
      author,
      publisher: author,
    },
    getBreadcrumbs(page),
  ];
}

/** The Schema.org description of a page, as JSON-LD. */
export const getStructuredData = (page: PlainPage) => ({ "@context": "https://schema.org", "@graph": getNodes(page) });
