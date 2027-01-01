import type { Preview } from "@storybook/react-vite";

import "./preview.css";

// The tests run every story in both themes. In Storybook, the toolbar has a switch.
const theme = import.meta.env.STORYBOOK_THEME ?? "light";

const preview: Preview = {
  tags: ["autodocs"],
  initialGlobals: { theme },
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
      },
    },
  },
  decorators: [
    (Story, { globals }) => {
      // Before the story renders, so that menus that start open have the theme too.
      document.documentElement.classList.toggle("dark", globals.theme === "dark");
      return <Story />;
    },
  ],
  parameters: {
    layout: "centered",
    // Accessibility problems fail the test run.
    a11y: {
      test: "error",
      config: {
        rules: [
          // Off in axe by default. It measures the drawn box, so it cannot see that a tag's remove button takes clicks
          // from the full height of the tag.
          { id: "target-size", enabled: true, selector: "*:not([data-slot=tag-remove])" },
        ],
      },
    },
    options: { storySort: { order: ["Introduction", "Foundations", "Components"] } },
  },
};

export default preview;
