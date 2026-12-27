import type { Preview } from "@storybook/react-vite";

import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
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
