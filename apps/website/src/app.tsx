import { TooltipProvider } from "@brifl/react";
import { Route, Routes } from "react-router";

import { Layout } from "./layout/layout";
import { components } from "./lib/pages";
import { ColorPage } from "./pages/color";
import { ComponentPage } from "./pages/component";
import { IconsPage } from "./pages/icons";
import { NotFoundPage } from "./pages/not-found";
import { OverviewPage } from "./pages/overview";
import { TypographyPage } from "./pages/typography";

export function App() {
  return (
    <TooltipProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<OverviewPage />} />
          <Route path="color" element={<ColorPage />} />
          <Route path="typography" element={<TypographyPage />} />
          <Route path="icons" element={<IconsPage />} />
          {components.map((page) => (
            <Route key={page.slug} path={page.slug} element={<ComponentPage key={page.slug} page={page} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </TooltipProvider>
  );
}
