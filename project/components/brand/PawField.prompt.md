Scattered paw-print texture for section backgrounds — the logo's decorative motif.

```jsx
<section style={{ position: 'relative' }}>
  <PawField tone="light" density={6} />
  …
</section>
```

- Parent must be `position: relative`. Paws sit at 10–16% opacity; never above 20%.
- At most one PawField per section, and never behind body copy at full density — drop `density` to 4–5 on text-heavy blocks.
