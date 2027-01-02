---
"@brifl/react": minor
---

**Breaking:** Some components have new names, to match Base UI and shadcn/ui. Change the names in your code. The props stay the same.

- `Modal` is now `Dialog`. This includes its parts, so `ModalContent` is now `DialogContent`.
- `CreateModal` is now `CreateDialog`.
- `Range` is now `Slider`.
- `Divider` is now `Separator`.

If you select components by `data-slot` in your CSS, change those names too, such as `modal-content` to `dialog-content`.
