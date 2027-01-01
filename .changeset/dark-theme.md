---
"@brifl/react": minor
---

Add a dark theme for every component. Put the class `dark` on the `html` element to turn it on.

**Breaking:** blue text, icons, progress bars and sliders now use `--accent-foreground` instead of `--primary`, and delete buttons and important badges use the new `--destructive-fill` instead of `--destructive-strong`. If you changed `--primary` or `--destructive-strong`, set the other variable too. `:root` variables that you changed need a value for `.dark` as well.
