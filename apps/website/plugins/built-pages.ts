import { existsSync } from "node:fs";
import { extname, join } from "node:path";

import type { Plugin } from "vite";

/**
 * Makes `vite preview` answer with the built page of each address, as Vercel does. Vite itself answers `/button` with
 * the home page, because it only finds `button/index.html` at `/button/`. React then reports that the HTML of the
 * page, or of an example in a frame, does not match.
 */
export function builtPages(): Plugin {
  return {
    name: "built-pages",
    configurePreviewServer({ config, middlewares }) {
      const dist = join(config.root, config.build.outDir);
      middlewares.use((request, _response, next) => {
        const { pathname, search } = new URL(request.url!, "http://localhost");
        if (!extname(pathname)) {
          const page = `${pathname.replace(/\/+$/, "")}/index.html`;
          request.url = (existsSync(join(dist, page)) ? page : "/404.html") + search;
        }
        next();
      });
    },
  };
}
