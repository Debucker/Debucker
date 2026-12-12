# Profile images

Every image in `assets/` is generated. Edit the source here, not the SVGs.

| File | Makes |
| --- | --- |
| `gen.mjs` | header, buttons, and calls the stack |
| `orbit.mjs` | the stack: one orbit per layer, one dot per tool, and the tool table |

```
node _src/gen.mjs
```

Serve the repo folder and open `_src/preview.html` to see the README in GitHub's light and dark themes.
