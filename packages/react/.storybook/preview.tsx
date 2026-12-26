import type { Preview } from "@storybook/react-vite";

import "./preview.css";

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    // Accessibility problems fail the test run.
    a11y: { test: "error" },
    options: { storySort: { order: ["Introduction", "Foundations", "Components"] } },
  },
};

export default preview;
