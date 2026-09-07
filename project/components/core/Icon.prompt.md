Single-color icon glyph for buttons, list bullets and feature headers; use it anywhere the brand needs a paw, scissors, droplet or contact mark.

```jsx
<Icon name="paw-print" size={24} style={{ color: 'var(--blue-600)' }} />
```

- `name` is a [Lucide](https://lucide.dev) slug. Brand-approved set: `paw-print`, `scissors`, `droplets`, `wind`, `sparkles`, `truck`, `shopping-bag`, `heart`, `phone`, `map-pin`, `instagram`, `message-circle`, `clock`, `star`, `chevron-down`, `chevron-right`, `check`, `menu`, `x`.
- Colour comes from `currentColor` — set `color` on the icon or its parent, never a `fill` prop.
- Loaded from the unpkg CDN at render time; icons appear blank offline.
