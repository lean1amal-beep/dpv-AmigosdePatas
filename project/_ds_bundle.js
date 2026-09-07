/* @ds-bundle: {"format":4,"namespace":"AmigosDePatasDesignSystem_fa6d51","components":[{"name":"CircleFrame","sourcePath":"components/brand/CircleFrame.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"PawField","sourcePath":"components/brand/PawField.jsx"},{"name":"PhotoFrame","sourcePath":"components/brand/PhotoFrame.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Ribbon","sourcePath":"components/core/Ribbon.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"FaqItem","sourcePath":"components/sections/FaqItem.jsx"},{"name":"SectionHeading","sourcePath":"components/sections/SectionHeading.jsx"},{"name":"ServiceCard","sourcePath":"components/sections/ServiceCard.jsx"},{"name":"TestimonialCard","sourcePath":"components/sections/TestimonialCard.jsx"}],"sourceHashes":{"assets/icon-inject.js":"7314ddbce465","components/brand/CircleFrame.jsx":"dc66c8db1714","components/brand/Logo.jsx":"a88041521240","components/brand/PawField.jsx":"b452cec38026","components/brand/PhotoFrame.jsx":"7f05f7c22803","components/core/Badge.jsx":"779faeec170a","components/core/Button.jsx":"4f457ca553ad","components/core/Card.jsx":"94e1537a8525","components/core/Icon.jsx":"01cdf0aab679","components/core/IconButton.jsx":"15b8bab50444","components/core/Ribbon.jsx":"57a45fda906b","components/forms/Checkbox.jsx":"fe6f001124a0","components/forms/Input.jsx":"8a96d128d40a","components/forms/Select.jsx":"df8542026c7d","components/forms/Textarea.jsx":"7a75b25f49a2","components/sections/FaqItem.jsx":"c72d2507f8e7","components/sections/SectionHeading.jsx":"b2473fa99ad1","components/sections/ServiceCard.jsx":"a4859a89c3da","components/sections/TestimonialCard.jsx":"a3fdcaafaaa1","ui_kits/website/Contact.jsx":"25afd0e3fce0","ui_kits/website/Header.jsx":"7d60a9b479f9","ui_kits/website/Hero.jsx":"0f60072547f0","ui_kits/website/QuoteModal.jsx":"531b339a852a","ui_kits/website/Services.jsx":"a7037fa8f2d1","ui_kits/website/Testimonials.jsx":"d71648dc263b"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AmigosDePatasDesignSystem_fa6d51 = window.AmigosDePatasDesignSystem_fa6d51 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// assets/icon-inject.js
try { (() => {
// Inlines Lucide SVGs into any [data-lucide] element, so icons are real <svg>
// markup that inherits currentColor (CSS mask images do not survive export).
(() => {
  const BASE = 'https://unpkg.com/lucide-static@0.469.0/icons/';
  const cache = new Map();
  const paint = el => {
    const name = el.getAttribute('data-lucide');
    if (!name || el.dataset.painted) return;
    el.dataset.painted = '1';
    const size = el.getAttribute('data-size') || 24;
    const put = t => {
      el.innerHTML = t.replace('width="24"', `width="${size}"`).replace('height="24"', `height="${size}"`);
    };
    if (cache.has(name)) return put(cache.get(name));
    fetch(BASE + name + '.svg').then(r => r.ok ? r.text() : '').then(t => {
      cache.set(name, t);
      put(t);
    }).catch(() => {});
  };
  const run = () => document.querySelectorAll('[data-lucide]').forEach(paint);
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
  window.paintLucideIcons = run;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "assets/icon-inject.js", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Brand lockup: the registered circular logo, with the marker-face wordmark and
 *  serif tagline set beside it. */
function Logo({
  src = 'assets/logo-amigos-de-patas.jpg',
  size = 56,
  showText = true,
  tone = 'navy',
  style,
  ...rest
}) {
  const fg = tone === 'onDark' ? 'var(--white)' : 'var(--navy-800)';
  const sub = tone === 'onDark' ? 'var(--sky-200)' : 'var(--ink-500)';
  return /*#__PURE__*/React.createElement("a", _extends({
    href: "#top",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      textDecoration: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "Amigos de Patas \u2014 Centro de est\xE9tica animal",
    style: {
      width: size,
      height: size,
      borderRadius: 'var(--radius-circle)',
      objectFit: 'cover',
      flex: 'none'
    }
  }), showText ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: size * 0.42,
      lineHeight: 1,
      color: fg,
      whiteSpace: 'nowrap'
    }
  }, "Amigos de Patas"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-serif)',
      fontStyle: 'italic',
      fontSize: Math.max(11, size * 0.2),
      color: sub,
      letterSpacing: '0.02em',
      whiteSpace: 'nowrap'
    }
  }, "Centro de est\xE9tica animal")) : null);
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const cardTones = {
  white: {
    background: 'var(--surface-card)',
    border: 'var(--border-width) solid var(--border-sky)',
    color: 'var(--text-body)'
  },
  tint: {
    background: 'var(--surface-tint)',
    border: 'var(--border-width) solid var(--sky-200)',
    color: 'var(--text-body)'
  },
  navy: {
    background: 'var(--surface-deep)',
    border: 'var(--border-width) solid rgba(255,255,255,.14)',
    color: 'var(--text-on-dark-soft)'
  },
  outline: {
    background: 'transparent',
    border: 'var(--border-width) solid var(--border-soft)',
    color: 'var(--text-body)'
  }
};

/** Rounded container with a 2px sky border — the base surface for services,
 *  testimonials and contact blocks. */
function Card({
  children,
  tone = 'white',
  hoverable = false,
  pad = 'var(--card-pad)',
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      borderRadius: 'var(--radius-card)',
      padding: pad,
      overflow: 'hidden',
      boxShadow: hoverable && hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transform: hoverable && hover ? 'var(--lift-hover)' : undefined,
      transition: 'box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-out)',
      ...cardTones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const LUCIDE_BASE = 'https://unpkg.com/lucide-static@0.469.0/icons/';
const iconCache = new Map();

/** Monochrome icon: the Lucide static SVG is fetched once per name and inlined as
 *  real `<svg>` markup, so it inherits `currentColor` and survives image export. */
function Icon({
  name = 'paw-print',
  size = 20,
  style,
  ...rest
}) {
  const [markup, setMarkup] = React.useState(() => iconCache.get(name) || null);
  React.useEffect(() => {
    if (iconCache.has(name)) {
      setMarkup(iconCache.get(name));
      return;
    }
    let alive = true;
    fetch(LUCIDE_BASE + name + '.svg').then(r => r.ok ? r.text() : '').then(t => {
      iconCache.set(name, t);
      if (alive) setMarkup(t);
    }).catch(() => {});
    return () => {
      alive = false;
    };
  }, [name]);
  const sized = markup ? markup.replace('width="24"', `width="${size}"`).replace('height="24"', `height="${size}"`) : null;
  return /*#__PURE__*/React.createElement("span", _extends({
    "aria-hidden": "true",
    "data-icon": name,
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      lineHeight: 0,
      ...style
    },
    dangerouslySetInnerHTML: sized ? {
      __html: sized
    } : undefined
  }, rest));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/brand/CircleFrame.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Double-ring circular frame from the logo. Wraps a photo, or shows a labelled
 *  empty slot when no image has been supplied yet. */
function CircleFrame({
  src,
  alt = '',
  size = 240,
  ring = 'navy',
  label,
  style,
  ...rest
}) {
  const rings = {
    navy: {
      outer: 'var(--navy-800)',
      inner: 'var(--blue-600)'
    },
    blue: {
      outer: 'var(--blue-600)',
      inner: 'var(--sky-300)'
    },
    sky: {
      outer: 'var(--sky-300)',
      inner: 'var(--white)'
    }
  }[ring];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: size,
      height: size,
      borderRadius: 'var(--radius-circle)',
      flex: 'none',
      background: rings.outer,
      padding: Math.max(6, size * 0.035),
      boxShadow: 'var(--shadow-md)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 'var(--radius-circle)',
      background: rings.inner,
      padding: Math.max(4, size * 0.022),
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 'var(--radius-circle)',
      overflow: 'hidden',
      background: 'var(--sky-100)',
      display: 'grid',
      placeItems: 'center',
      textAlign: 'center'
    }
  }, src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--ink-400)',
      display: 'grid',
      justifyItems: 'center',
      gap: 'var(--space-2)',
      padding: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "paw-print",
    size: Math.max(18, size * 0.13)
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)'
    }
  }, label || 'Foto')))));
}
Object.assign(__ds_scope, { CircleFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/CircleFrame.jsx", error: String((e && e.message) || e) }); }

// components/brand/PawField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const PAW_LAYOUT = [{
  top: '8%',
  left: '6%',
  size: 34,
  rot: -18,
  o: 0.16
}, {
  top: '26%',
  left: '22%',
  size: 22,
  rot: 12,
  o: 0.12
}, {
  top: '62%',
  left: '10%',
  size: 28,
  rot: 24,
  o: 0.14
}, {
  top: '80%',
  left: '30%',
  size: 18,
  rot: -10,
  o: 0.1
}, {
  top: '14%',
  left: '68%',
  size: 26,
  rot: 16,
  o: 0.13
}, {
  top: '44%',
  left: '84%',
  size: 36,
  rot: -22,
  o: 0.15
}, {
  top: '72%',
  left: '66%',
  size: 22,
  rot: 8,
  o: 0.11
}, {
  top: '90%',
  left: '88%',
  size: 30,
  rot: -14,
  o: 0.12
}];

/** Decorative scattered paw prints, the logo's background texture. Absolutely
 *  positioned and non-interactive — drop it inside a `position:relative` section. */
function PawField({
  tone = 'ink',
  density = 8,
  opacity = 1,
  style,
  ...rest
}) {
  const color = tone === 'light' ? 'var(--paw-ink-on-dark)' : tone === 'blue' ? 'var(--blue-600)' : 'var(--paw-ink)';
  return /*#__PURE__*/React.createElement("div", _extends({
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden',
      color,
      ...style
    }
  }, rest), PAW_LAYOUT.slice(0, density).map((p, i) => /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    key: i,
    name: "paw-print",
    size: p.size,
    style: {
      position: 'absolute',
      top: p.top,
      left: p.left,
      opacity: p.o * opacity,
      transform: `rotate(${p.rot}deg)`
    }
  })));
}
Object.assign(__ds_scope, { PawField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/PawField.jsx", error: String((e && e.message) || e) }); }

// components/brand/PhotoFrame.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Rounded photo frame with an optional bottom scrim + caption. Renders an
 *  honest, labelled empty slot until a real photograph is supplied. */
function PhotoFrame({
  src,
  alt = '',
  label = 'Foto',
  caption,
  ratio = '4 / 3',
  radius = 'var(--radius-media)',
  tone = 'light',
  style,
  ...rest
}) {
  const slotInk = tone === 'onDark' ? 'var(--sky-200)' : 'var(--ink-400)';
  return /*#__PURE__*/React.createElement("figure", _extends({
    style: {
      margin: 0,
      position: 'relative',
      aspectRatio: ratio,
      borderRadius: radius,
      overflow: 'hidden',
      background: 'var(--sky-100)',
      border: 'var(--border-width) solid var(--border-sky)',
      boxShadow: 'var(--shadow-sm)',
      ...style
    }
  }, rest), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'grid',
      placeItems: 'center',
      gap: 'var(--space-2)',
      color: slotInk,
      textAlign: 'center',
      padding: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      justifyItems: 'center',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "camera",
    size: 26
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)',
      maxWidth: 220
    }
  }, label))), caption ? /*#__PURE__*/React.createElement("figcaption", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'flex-end',
      padding: 'var(--space-5)',
      background: 'var(--scrim-photo)',
      color: 'var(--white)',
      font: 'var(--type-subheading)'
    }
  }, caption) : null);
}
Object.assign(__ds_scope, { PhotoFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/PhotoFrame.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const badgeBase = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--space-2)',
  fontFamily: 'var(--font-sans)',
  fontWeight: 'var(--weight-bold)',
  fontSize: 'var(--text-xs)',
  textTransform: 'uppercase',
  letterSpacing: 'var(--tracking-label)',
  padding: '7px 14px',
  borderRadius: 'var(--radius-pill)',
  border: 'var(--border-width) solid transparent'
};
const badgeTones = {
  sky: {
    background: 'var(--sky-100)',
    color: 'var(--navy-800)',
    borderColor: 'var(--sky-200)'
  },
  blue: {
    background: 'var(--blue-600)',
    color: 'var(--white)'
  },
  navy: {
    background: 'var(--navy-800)',
    color: 'var(--white)'
  },
  amber: {
    background: 'var(--amber-100)',
    color: '#7A5410',
    borderColor: 'var(--amber-400)'
  },
  outlineOnDark: {
    background: 'rgba(255,255,255,.12)',
    color: 'var(--white)',
    borderColor: 'rgba(255,255,255,.4)'
  }
};

/** Small uppercase pill for eyebrow labels ("10 anos de confiança"), tags and status. */
function Badge({
  children,
  tone = 'sky',
  icon,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...badgeBase,
      ...badgeTones[tone],
      ...style
    }
  }, rest), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 14
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const btnBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 'var(--space-2)',
  fontFamily: 'var(--font-sans)',
  fontWeight: 'var(--weight-bold)',
  textTransform: 'uppercase',
  letterSpacing: 'var(--tracking-wide)',
  textDecoration: 'none',
  cursor: 'pointer',
  border: 'var(--border-width) solid transparent',
  borderRadius: 'var(--radius-control)',
  transition: 'var(--transition-control)',
  whiteSpace: 'nowrap'
};
const btnSizes = {
  sm: {
    fontSize: 'var(--text-xs)',
    padding: '9px 18px'
  },
  md: {
    fontSize: 'var(--text-sm)',
    padding: '13px 26px'
  },
  lg: {
    fontSize: 'var(--text-base)',
    padding: '17px 34px'
  }
};
const btnVariants = {
  cta: {
    background: 'var(--btn-cta-bg)',
    color: 'var(--btn-cta-fg)',
    boxShadow: 'var(--shadow-cta)'
  },
  primary: {
    background: 'var(--btn-primary-bg)',
    color: 'var(--btn-primary-fg)',
    boxShadow: 'var(--shadow-sm)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--navy-800)',
    borderColor: 'var(--navy-800)'
  },
  ghost: {
    background: 'transparent',
    color: 'var(--btn-ghost-fg)'
  },
  onDark: {
    background: 'var(--white)',
    color: 'var(--navy-800)'
  },
  whatsapp: {
    background: 'var(--whatsapp)',
    color: '#04351A',
    boxShadow: 'var(--shadow-sm)'
  }
};
const btnHover = {
  cta: {
    background: 'var(--btn-cta-bg-hover)'
  },
  primary: {
    background: 'var(--btn-primary-bg-hover)'
  },
  outline: {
    background: 'var(--navy-800)',
    color: 'var(--white)'
  },
  ghost: {
    background: 'var(--sky-100)'
  },
  onDark: {
    background: 'var(--sky-100)'
  },
  whatsapp: {
    background: '#1FBE5B'
  }
};

/** Primary call-to-action control. `cta` is the warm amber button reserved for
 *  "Pedir orçamento"; `primary` is the everyday blue action. */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  icon,
  iconRight,
  fullWidth = false,
  disabled = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const Tag = href ? 'a' : 'button';
  const composed = {
    ...btnBase,
    ...btnSizes[size],
    ...btnVariants[variant],
    ...(hover && !disabled ? btnHover[variant] : null),
    width: fullWidth ? '100%' : undefined,
    transform: disabled ? undefined : press ? 'var(--press-scale)' : hover ? 'var(--lift-hover)' : undefined,
    opacity: disabled ? 0.45 : 1,
    pointerEvents: disabled ? 'none' : undefined,
    ...style
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    disabled: href ? undefined : disabled,
    style: composed,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false)
  }, rest), icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'lg' ? 22 : 18
  }) : null, children, iconRight ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: size === 'lg' ? 22 : 18
  }) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const iconBtnBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 'var(--radius-circle)',
  border: 'var(--border-width) solid transparent',
  cursor: 'pointer',
  transition: 'var(--transition-control)'
};
const iconBtnSizes = {
  sm: 32,
  md: 40,
  lg: 48
};
const iconBtnVariants = {
  solid: {
    background: 'var(--blue-600)',
    color: 'var(--white)'
  },
  soft: {
    background: 'var(--sky-100)',
    color: 'var(--navy-800)'
  },
  outline: {
    background: 'transparent',
    color: 'var(--navy-800)',
    borderColor: 'var(--border-sky)'
  },
  onDark: {
    background: 'rgba(255,255,255,.14)',
    color: 'var(--white)'
  }
};
const iconBtnHover = {
  solid: {
    background: 'var(--blue-700)'
  },
  soft: {
    background: 'var(--sky-200)'
  },
  outline: {
    background: 'var(--sky-100)',
    borderColor: 'var(--sky-400)'
  },
  onDark: {
    background: 'rgba(255,255,255,.26)'
  }
};

/** Circular icon-only control: social links, carousel arrows, close buttons. */
function IconButton({
  icon = 'paw-print',
  label,
  variant = 'soft',
  size = 'md',
  href,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const Tag = href ? 'a' : 'button';
  const px = iconBtnSizes[size];
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    "aria-label": label,
    title: label,
    style: {
      ...iconBtnBase,
      width: px,
      height: px,
      ...iconBtnVariants[variant],
      ...(hover ? iconBtnHover[variant] : null),
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'sm' ? 16 : size === 'lg' ? 24 : 20
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Ribbon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ribbonTones = {
  blue: {
    background: 'var(--blue-600)',
    color: 'var(--white)'
  },
  navy: {
    background: 'var(--navy-800)',
    color: 'var(--white)'
  },
  sky: {
    background: 'var(--sky-300)',
    color: 'var(--navy-900)'
  },
  amber: {
    background: 'var(--amber-500)',
    color: 'var(--navy-900)'
  }
};

/** Section title on a folded banner, echoing the blue ribbon in the logo. */
function Ribbon({
  children,
  tone = 'blue',
  icon,
  style,
  ...rest
}) {
  const t = ribbonTones[tone];
  const notch = 'polygon(0 0, 100% 0, calc(100% - 22px) 50%, 100% 100%, 0 100%, 22px 50%)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      justifyContent: 'center',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: '14px 56px',
      clipPath: notch,
      background: t.background,
      color: t.color,
      font: 'var(--type-display-small)',
      letterSpacing: '0.01em'
    }
  }, icon ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22
  }) : null, /*#__PURE__*/React.createElement("span", null, children)));
}
Object.assign(__ds_scope, { Ribbon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Ribbon.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Square-with-rounded-corners checkbox, blue fill when checked. */
function Checkbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isOn = checked === undefined ? internal : checked;
  const toggle = () => {
    if (disabled) return;
    if (checked === undefined) setInternal(v => !v);
    if (onChange) onChange(!isOn);
  };
  return /*#__PURE__*/React.createElement("label", _extends({
    onClick: toggle,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      cursor: disabled ? 'default' : 'pointer',
      font: 'var(--type-body-sm)',
      color: 'var(--text-body)',
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      flex: 'none',
      borderRadius: 'var(--radius-xs)',
      background: isOn ? 'var(--blue-600)' : 'var(--white)',
      border: 'var(--border-width) solid ' + (isOn ? 'var(--blue-600)' : 'var(--border-soft)'),
      color: 'var(--white)',
      display: 'grid',
      placeItems: 'center',
      transition: 'var(--transition-control)'
    }
  }, isOn ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14
  }) : null), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const fieldLabel = {
  font: 'var(--type-label)',
  letterSpacing: 'var(--tracking-label)',
  textTransform: 'uppercase',
  color: 'var(--navy-800)'
};
const fieldBox = {
  boxSizing: 'border-box',
  width: '100%',
  fontFamily: 'var(--font-sans)',
  fontWeight: 'var(--weight-medium)',
  fontSize: 'var(--text-base)',
  color: 'var(--text-body)',
  background: 'var(--white)',
  border: 'var(--border-width) solid var(--border-soft)',
  borderRadius: 'var(--radius-md)',
  padding: '14px 18px',
  outline: 'none',
  transition: 'border-color var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)'
};

/** Single-line text field with uppercase label and optional hint/error. */
function Input({
  label,
  hint,
  error,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || `in-${label ? label.replace(/\s+/g, '-').toLowerCase() : 'field'}`;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: fieldLabel
  }, label) : null, /*#__PURE__*/React.createElement("input", _extends({
    id: fid,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      ...fieldBox,
      borderColor: error ? 'var(--danger)' : focus ? 'var(--focus-ring)' : 'var(--border-soft)',
      boxShadow: focus ? 'var(--ring-focus)' : 'none',
      ...style
    }
  }, rest)), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)',
      color: 'var(--danger)'
    }
  }, error) : hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Service picker for the orçamento form. Native select, brand chrome. */
function Select({
  label,
  hint,
  options = [],
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || 'sel-field';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: {
      font: 'var(--type-label)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--navy-800)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'grid'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: fid,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      boxSizing: 'border-box',
      width: '100%',
      appearance: 'none',
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-body)',
      background: 'var(--white)',
      border: 'var(--border-width) solid ' + (focus ? 'var(--focus-ring)' : 'var(--border-soft)'),
      borderRadius: 'var(--radius-md)',
      padding: '14px 46px 14px 18px',
      outline: 'none',
      boxShadow: focus ? 'var(--ring-focus)' : 'none',
      cursor: 'pointer',
      ...style
    }
  }, rest), options.map(o => {
    const value = typeof o === 'string' ? o : o.value;
    const text = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, text);
  })), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    style: {
      position: 'absolute',
      right: 16,
      top: '50%',
      marginTop: -9,
      color: 'var(--blue-600)',
      pointerEvents: 'none'
    }
  })), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const areaLabel = {
  font: 'var(--type-label)',
  letterSpacing: 'var(--tracking-label)',
  textTransform: 'uppercase',
  color: 'var(--navy-800)'
};

/** Multi-line field for "conte o que você precisa para o seu pet". */
function Textarea({
  label,
  hint,
  rows = 4,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fid = id || 'ta-field';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: fid,
    style: areaLabel
  }, label) : null, /*#__PURE__*/React.createElement("textarea", _extends({
    id: fid,
    rows: rows,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      boxSizing: 'border-box',
      width: '100%',
      resize: 'vertical',
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--weight-medium)',
      fontSize: 'var(--text-base)',
      lineHeight: 'var(--leading-normal)',
      color: 'var(--text-body)',
      background: 'var(--white)',
      border: 'var(--border-width) solid ' + (focus ? 'var(--focus-ring)' : 'var(--border-soft)'),
      borderRadius: 'var(--radius-md)',
      padding: '14px 18px',
      outline: 'none',
      boxShadow: focus ? 'var(--ring-focus)' : 'none',
      transition: 'border-color var(--dur-base) var(--ease-standard), box-shadow var(--dur-base) var(--ease-standard)',
      ...style
    }
  }, rest)), hint ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, hint) : null);
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/sections/FaqItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Single expand/collapse FAQ row. */
function FaqItem({
  question,
  answer,
  defaultOpen = false,
  style,
  ...rest
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-card)',
      border: 'var(--border-width) solid var(--border-sky)',
      borderRadius: 'var(--radius-md)',
      padding: '0 var(--space-6)',
      boxShadow: open ? 'var(--shadow-sm)' : 'none',
      transition: 'box-shadow var(--dur-base) var(--ease-standard)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    "aria-expanded": open,
    style: {
      all: 'unset',
      boxSizing: 'border-box',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-4)',
      padding: 'var(--space-5) 0',
      cursor: 'pointer',
      font: 'var(--type-label)',
      fontSize: 'var(--text-sm)',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-title)'
    }
  }, /*#__PURE__*/React.createElement("span", null, question), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 20,
    style: {
      color: 'var(--blue-600)',
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-standard)'
    }
  })), open ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      padding: '0 0 var(--space-6)',
      font: 'var(--type-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-body)',
      maxWidth: '62ch'
    }
  }, answer) : null);
}
Object.assign(__ds_scope, { FaqItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/FaqItem.jsx", error: String((e && e.message) || e) }); }

// components/sections/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Section header stack: optional serif kicker, marker-face headline, lead paragraph. */
function SectionHeading({
  kicker,
  title,
  lead,
  align = 'center',
  tone = 'light',
  size = 'md',
  style,
  ...rest
}) {
  const titleColor = tone === 'onDark' ? 'var(--white)' : 'var(--text-title)';
  const leadColor = tone === 'onDark' ? 'var(--text-on-dark-soft)' : 'var(--text-body)';
  const kickerColor = tone === 'onDark' ? 'var(--sky-300)' : 'var(--blue-600)';
  const titleSize = {
    sm: 'var(--text-2xl)',
    md: 'var(--text-4xl)',
    lg: 'var(--text-5xl)'
  }[size];
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      display: 'grid',
      gap: 'var(--space-4)',
      textAlign: align,
      justifyItems: align === 'center' ? 'center' : 'start',
      maxWidth: align === 'center' ? 'var(--container-narrow)' : undefined,
      marginInline: align === 'center' ? 'auto' : undefined,
      ...style
    }
  }, rest), kicker ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-serif)',
      fontStyle: 'italic',
      fontSize: 'var(--text-lg)',
      color: kickerColor
    }
  }, kicker) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-heading)',
      fontWeight: 800,
      fontSize: titleSize,
      lineHeight: 1.1,
      letterSpacing: '-0.015em',
      color: titleColor,
      textWrap: 'pretty'
    }
  }, title), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      color: leadColor,
      maxWidth: '58ch'
    }
  }, lead) : null);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/sections/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** One grooming service: icon or photo, marker-face title, one line of copy. */
function ServiceCard({
  title,
  description,
  icon,
  photoLabel,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("article", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'grid',
      gap: 'var(--space-4)',
      background: 'var(--surface-card)',
      border: 'var(--border-width) solid var(--border-sky)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--card-pad)',
      boxShadow: hover ? 'var(--shadow-md)' : 'var(--shadow-sm)',
      transform: hover ? 'var(--lift-hover)' : undefined,
      transition: 'box-shadow var(--dur-base) var(--ease-standard), transform var(--dur-base) var(--ease-out)',
      ...style
    }
  }, rest), photoLabel ? /*#__PURE__*/React.createElement(__ds_scope.PhotoFrame, {
    ratio: "4 / 3",
    label: photoLabel,
    style: {
      boxShadow: 'none'
    }
  }) : icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 'var(--radius-circle)',
      background: 'var(--sky-100)',
      color: 'var(--blue-600)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 26
  })) : null, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      font: 'var(--type-display-small)',
      color: 'var(--text-title)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body-sm)',
      color: 'var(--text-body)'
    }
  }, description));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/sections/TestimonialCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Client quote card: serif quote, sky border, circular avatar slot. */
function TestimonialCard({
  quote,
  author,
  meta,
  avatarSrc,
  note,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("blockquote", _extends({
    style: {
      margin: 0,
      display: 'grid',
      gap: 'var(--space-4)',
      background: 'var(--surface-card)',
      border: 'var(--border-width) solid var(--border-sky)',
      borderRadius: 'var(--radius-card)',
      padding: 'var(--card-pad-lg)',
      boxShadow: 'var(--shadow-sm)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontFamily: 'var(--font-serif)',
      fontSize: 'var(--text-4xl)',
      lineHeight: 0.6,
      color: 'var(--sky-400)'
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-quote)',
      color: 'var(--text-title)'
    }
  }, quote), note ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body-sm)',
      color: 'var(--text-muted)'
    }
  }, note) : null, /*#__PURE__*/React.createElement("footer", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.CircleFrame, {
    size: 48,
    ring: "sky",
    src: avatarSrc,
    label: "",
    style: {
      boxShadow: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid'
    }
  }, /*#__PURE__*/React.createElement("cite", {
    style: {
      font: 'var(--type-label)',
      fontStyle: 'normal',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--navy-800)'
    }
  }, author), meta ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)',
      color: 'var(--text-muted)'
    }
  }, meta) : null)));
}
Object.assign(__ds_scope, { TestimonialCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/TestimonialCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeading,
  FaqItem,
  Ribbon,
  Button,
  Icon,
  PawField,
  Logo,
  IconButton,
  PhotoFrame,
  Card
} = window.AmigosDePatasDesignSystem_fa6d51;
const FAQS = [{
  question: 'COMO FAÇO PARA PEDIR UM ORÇAMENTO?',
  answer: 'É simples. Chame a gente pelo WhatsApp e conte o serviço que você precisa para o seu pet. Nossa equipe passa as informações e o valor para você.'
}, {
  question: 'MEU PET É MEDROSO OU FICA AGITADO DURANTE O ATENDIMENTO. VOCÊS ATENDEM?',
  answer: 'Sim. Cada pet tem seu jeito. O atendimento é feito com carinho e paciência, respeitando as características de cada animal.'
}, {
  question: 'VOCÊS FAZEM LEVA E TRAZ?',
  answer: 'Sim. Temos o serviço de leva e traz. Chame pelo WhatsApp para consultar a disponibilidade e as condições para o seu endereço.'
}];
function Faq() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-page)',
      padding: 'var(--section-y) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-narrow)',
      margin: '0 auto',
      display: 'grid',
      gap: 'var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    title: "PERGUNTAS FREQUENTES"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-3)'
    }
  }, FAQS.map((f, i) => /*#__PURE__*/React.createElement(FaqItem, _extends({
    key: f.question
  }, f, {
    defaultOpen: i === 0
  }))))));
}
function ClosingCta({
  onQuote
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--surface-sky)',
      padding: 'var(--section-y) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(PawField, {
    tone: "blue",
    density: 6
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,.8fr)',
      gap: 'var(--space-16)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)',
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    align: "left",
    title: "SEU PET MERECE ESSE CUIDADO"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      color: 'var(--navy-900)',
      maxWidth: '48ch'
    }
  }, "Voc\xEA j\xE1 sabe que n\xE3o precisa escolher o lugar mais bonito. Precisa escolher um lugar em que possa olhar para o seu pet depois e pensar:"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-quote)',
      fontSize: 'var(--text-2xl)',
      color: 'var(--navy-900)',
      maxWidth: '40ch'
    }
  }, "\u201CValeu a pena. Cuidaram dele de verdade.\u201D"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      color: 'var(--navy-900)'
    }
  }, "Pe\xE7a seu or\xE7amento e conte o que voc\xEA precisa para o seu pet."), /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    size: "lg",
    icon: "message-circle",
    onClick: onQuote
  }, "Pedir or\xE7amento")), /*#__PURE__*/React.createElement(PhotoFrame, {
    ratio: "4 / 5",
    label: "Tutor recebendo o pet de volta, com os dois felizes"
  })));
}

/** "Onde estamos": full-bleed Google Maps embed with an info card beside it. */
function MapSection({
  onQuote
}) {
  const rows = [{
    icon: 'map-pin',
    title: 'Endereço',
    lines: ["Rua Professora Joana D'Arc, LT 9", 'Queimados — RJ']
  }, {
    icon: 'message-circle',
    title: 'WhatsApp',
    lines: ['(21) 96811-1072', 'Peça seu orçamento por mensagem']
  }, {
    icon: 'clock',
    title: 'Horário',
    lines: ['A confirmar']
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "mapa",
    style: {
      position: 'relative',
      background: 'var(--surface-page)',
      paddingTop: 'var(--section-y-sm)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--gutter) var(--space-12)',
      display: 'grid',
      gap: 'var(--space-5)',
      justifyItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Ribbon, {
    tone: "blue",
    icon: "map-pin"
  }, "Onde estamos"), /*#__PURE__*/React.createElement(SectionHeading, {
    title: "ESTAMOS PERTINHO DE VOC\xCA",
    lead: "Estamos em Queimados, no Rio de Janeiro. Chame pelo WhatsApp para combinar o hor\xE1rio \u2014 ou pe\xE7a o leva e traz e a gente busca o seu pet."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1.55fr) minmax(320px,.45fr)',
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      minHeight: 520
    }
  }, /*#__PURE__*/React.createElement("iframe", {
    title: "Mapa \u2014 Amigos de Patas, Queimados RJ",
    src: "https://maps.google.com/maps?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil&z=16&output=embed",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      border: 0
    },
    loading: "lazy",
    referrerPolicy: "no-referrer-when-downgrade"
  })), /*#__PURE__*/React.createElement("aside", {
    style: {
      background: 'var(--surface-tint)',
      display: 'grid',
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement(PhotoFrame, {
    ratio: "4 / 3",
    radius: "0",
    label: "Pet finalizado, com acess\xF3rio, olhando para a c\xE2mera",
    style: {
      boxShadow: 'none',
      border: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-6)',
      padding: 'var(--space-8)'
    }
  }, rows.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.title,
    style: {
      display: 'flex',
      gap: 'var(--space-4)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--blue-600)',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.icon,
    size: 26
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid',
      gap: 'var(--space-1)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-display-small)',
      color: 'var(--blue-600)'
    }
  }, r.title), r.lines.map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    style: {
      font: 'var(--type-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--text-body)'
    }
  }, l))))), /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    icon: "message-circle",
    fullWidth: true,
    onClick: onQuote
  }, "Pedir or\xE7amento"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    icon: "map-pin",
    fullWidth: true,
    href: "https://maps.google.com/?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil"
  }, "Ver no Google Maps")))));
}
function Contact({
  onQuote
}) {
  const rows = [{
    icon: 'map-pin',
    label: 'Queimados — RJ'
  }, {
    icon: 'phone',
    label: '(21) 96811-1072'
  }, {
    icon: 'instagram',
    label: '@amigosdepatasesteticaanimal'
  }, {
    icon: 'clock',
    label: 'Horário de funcionamento a confirmar'
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "contato",
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--gradient-deep)',
      padding: 'var(--section-y) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(PawField, {
    tone: "light",
    density: 7,
    opacity: 1.2
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
      gap: 'var(--space-16)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-6)',
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    align: "left",
    tone: "onDark",
    title: "VAMOS DEIXAR SEU PET AINDA MAIS BONITO?",
    lead: "Mande uma mensagem, pe\xE7a seu or\xE7amento e descubra o melhor servi\xE7o para o seu pet."
  }), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, rows.map(r => /*#__PURE__*/React.createElement("li", {
    key: r.label,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      color: 'var(--white)',
      font: 'var(--type-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-circle)',
      background: 'rgba(255,255,255,.14)',
      display: 'grid',
      placeItems: 'center',
      color: 'var(--sky-300)',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.icon,
    size: 20
  })), r.label))), /*#__PURE__*/React.createElement(Button, {
    variant: "whatsapp",
    size: "lg",
    icon: "message-circle",
    onClick: onQuote
  }, "Pedir or\xE7amento pelo WhatsApp")), /*#__PURE__*/React.createElement(Card, {
    tone: "navy",
    pad: "var(--space-4)",
    style: {
      background: 'rgba(255,255,255,.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: '4 / 3',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("iframe", {
    title: "Mapa \u2014 Queimados RJ",
    src: "https://maps.google.com/maps?q=Rua%20Professora%20Joana%20D'Arc%2C%20LT%209%2C%20Queimados%2C%20RJ%2C%20Brazil&z=16&output=embed",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      border: 0
    },
    loading: "lazy",
    referrerPolicy: "no-referrer-when-downgrade"
  })))));
}
function FooterLink({
  children,
  href = '#'
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", {
    href: href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      font: 'var(--type-body)',
      fontSize: 'var(--text-base)',
      color: hover ? 'var(--white)' : 'var(--sky-200)',
      textDecoration: 'none',
      transition: 'color var(--dur-base) var(--ease-standard)'
    }
  }, children);
}
function FooterCol({
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)',
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      font: 'var(--type-label)',
      fontSize: 'var(--text-sm)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--white)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)',
      justifyItems: 'start'
    }
  }, children));
}
function Footer() {
  const contact = [{
    icon: 'phone',
    lines: ['(21) 96811-1072']
  }, {
    icon: 'map-pin',
    lines: ["Rua Professora Joana D'Arc, LT 9", 'Queimados — RJ']
  }, {
    icon: 'clock',
    lines: ['Horário a confirmar']
  }, {
    icon: 'instagram',
    lines: ['@amigosdepatasesteticaanimal']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--navy-900)',
      padding: 'var(--space-16) var(--gutter) var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'grid',
      gap: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    src: "../../assets/logo-amigos-de-patas.jpg",
    size: 56,
    tone: "onDark"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(FooterCol, {
    title: "Navega\xE7\xE3o"
  }, /*#__PURE__*/React.createElement(FooterLink, {
    href: "#top"
  }, "In\xEDcio"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#servicos"
  }, "Servi\xE7os"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#sobre"
  }, "Sobre"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#depoimentos"
  }, "Depoimentos"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#mapa"
  }, "Contato")), /*#__PURE__*/React.createElement(FooterCol, {
    title: "Servi\xE7os"
  }, /*#__PURE__*/React.createElement(FooterLink, {
    href: "#servicos"
  }, "Banho completo"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#servicos"
  }, "Tosa na m\xE1quina"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#servicos"
  }, "Tosa na tesoura"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#servicos"
  }, "Escova\xE7\xE3o completa"), /*#__PURE__*/React.createElement(FooterLink, {
    href: "#servicos"
  }, "Leva e traz")), /*#__PURE__*/React.createElement(FooterCol, {
    title: "Contato"
  }, contact.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.icon,
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--sky-400)',
      marginTop: 3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.icon,
    size: 18
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'grid'
    }
  }, r.lines.map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    style: {
      font: 'var(--type-body)',
      fontSize: 'var(--text-base)',
      color: 'var(--sky-200)'
    }
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'rgba(255,255,255,.14)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body-sm)',
      fontSize: 'var(--text-xs)',
      color: 'var(--ink-300)'
    }
  }, "\xA9 2026 Amigos de Patas Est\xE9tica Animal \xB7 Rua Professora Joana D'Arc, LT 9 \xB7 Queimados \u2014 RJ \xB7 (21) 96811-1072"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "instagram",
    label: "Instagram",
    variant: "onDark",
    size: "sm",
    href: "https://instagram.com/amigosdepatasesteticaanimal"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "message-circle",
    label: "WhatsApp",
    variant: "onDark",
    size: "sm"
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "phone",
    label: "Telefone",
    variant: "onDark",
    size: "sm"
  })))));
}
Object.assign(window, {
  Faq,
  ClosingCta,
  MapSection,
  Contact,
  Footer,
  FooterCol,
  FooterLink,
  FAQS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
const {
  Logo,
  Button,
  Icon
} = window.AmigosDePatasDesignSystem_fa6d51;
const NAV = [{
  label: 'Início',
  href: '#top'
}, {
  label: 'Serviços',
  href: '#servicos'
}, {
  label: 'Sobre',
  href: '#sobre'
}, {
  label: 'Depoimentos',
  href: '#depoimentos'
}, {
  label: 'Contato',
  href: '#mapa'
}];
function NavLink({
  item,
  floating
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: item.href,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-block',
      paddingBottom: 3,
      font: 'var(--type-label)',
      fontSize: 'var(--text-sm)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      textDecoration: 'none',
      color: floating ? hover ? 'var(--white)' : 'rgba(255,255,255,.82)' : hover ? 'var(--blue-600)' : 'var(--navy-800)',
      borderBottom: '2px solid ' + (hover ? floating ? 'var(--amber-500)' : 'var(--blue-600)' : 'transparent'),
      transition: 'color var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard)'
    }
  }, item.label));
}

/** Site header. `overlay` floats it transparently over the hero photo. */
function Header({
  onQuote,
  overlay = false
}) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    if (!overlay) return;
    const el = document.scrollingElement || document.documentElement;
    const onScroll = () => setScrolled(el.scrollTop > 80);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);
  const floating = overlay && !scrolled;
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: overlay ? 'fixed' : 'sticky',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 40,
      background: floating ? 'transparent' : 'rgba(255,255,255,.92)',
      backdropFilter: floating ? 'none' : 'var(--blur-glass)',
      borderBottom: floating ? '1px solid transparent' : '1px solid var(--border-soft)',
      transition: 'background-color var(--dur-slow) var(--ease-standard), border-color var(--dur-slow) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: floating ? '18px var(--gutter)' : '12px var(--gutter)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 'var(--space-8)',
      transition: 'padding var(--dur-slow) var(--ease-standard)'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    src: "../../assets/logo-amigos-de-patas.jpg",
    size: floating ? 56 : 48,
    tone: floating ? 'onDark' : 'navy'
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-8)',
      flex: 1,
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("ul", {
    "data-nav-links": true,
    style: {
      display: 'flex',
      gap: 'var(--space-6)',
      listStyle: 'none',
      margin: 0,
      padding: 0,
      whiteSpace: 'nowrap'
    }
  }, NAV.map(n => /*#__PURE__*/React.createElement(NavLink, {
    key: n.href,
    item: n,
    floating: floating
  }))), /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    size: "sm",
    onClick: onQuote,
    style: {
      flex: 'none'
    }
  }, "Pedir or\xE7amento"))));
}

/** Floating WhatsApp action, bottom-right on every screen. */
function WhatsappFab({
  onQuote
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onQuote,
    "aria-label": "Pedir or\xE7amento pelo WhatsApp",
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'fixed',
      right: 28,
      bottom: 28,
      zIndex: 50,
      width: 64,
      height: 64,
      borderRadius: 'var(--radius-circle)',
      border: 'none',
      cursor: 'pointer',
      background: 'var(--whatsapp)',
      color: '#04351A',
      display: 'grid',
      placeItems: 'center',
      boxShadow: 'var(--shadow-lg)',
      transform: hover ? 'var(--lift-hover)' : undefined,
      transition: 'var(--transition-control)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "message-circle",
    size: 30
  }));
}
function Section({
  id,
  tone = 'white',
  children,
  style
}) {
  const grounds = {
    white: {
      background: 'var(--surface-page)'
    },
    tint: {
      background: 'var(--surface-tint)'
    },
    sky: {
      background: 'var(--surface-sky)'
    },
    navy: {
      background: 'var(--surface-deep)',
      color: 'var(--text-on-dark-soft)'
    },
    gradient: {
      background: 'var(--gradient-hero)',
      color: 'var(--text-on-dark-soft)'
    }
  }[tone];
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      position: 'relative',
      overflow: 'hidden',
      padding: 'var(--section-y) var(--gutter)',
      ...grounds,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto'
    }
  }, children));
}
Object.assign(window, {
  Header,
  NavLink,
  WhatsappFab,
  Section,
  NAV
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
const {
  Badge,
  Button,
  PawField,
  PhotoFrame,
  SectionHeading,
  Icon
} = window.AmigosDePatasDesignSystem_fa6d51;

/** Full-bleed photo hero: transparent header sits over it, copy right-aligned on
 *  a navy scrim, two actions side by side. */
function Hero({
  onQuote
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "top",
    style: {
      position: 'relative',
      overflow: 'hidden',
      minHeight: '92vh',
      display: 'flex',
      alignItems: 'center',
      background: 'var(--navy-800)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/hero-pet.png",
    alt: "Pet rec\xE9m-finalizado na Amigos de Patas",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'left center'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(100deg, rgba(18,41,77,.30) 0%, rgba(18,41,77,.55) 40%, rgba(18,41,77,.90) 100%)'
    }
  }), /*#__PURE__*/React.createElement(PawField, {
    tone: "light",
    density: 6,
    opacity: 1.1
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '176px var(--gutter) var(--space-24) var(--gutter)',
      display: 'grid',
      justifyContent: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 480,
      display: 'grid',
      justifyItems: 'end',
      textAlign: 'right',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: 'var(--text-4xl)',
      lineHeight: 1.08,
      color: 'var(--white)',
      textWrap: 'pretty'
    }
  }, "SEU PET BEM CUIDADO. E DO JEITINHO QUE VOC\xCA GOSTA."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      fontSize: 'var(--text-md)',
      color: 'var(--white)'
    }
  }, "Banho e tosa com carinho, paci\xEAncia e capricho para seu pet sair cheiroso, bem escovado e lindo de verdade."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-4)',
      flexWrap: 'wrap',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    size: "lg",
    icon: "message-circle",
    onClick: onQuote
  }, "Pedir or\xE7amento"), /*#__PURE__*/React.createElement(Button, {
    variant: "onDark",
    size: "lg",
    href: "#servicos"
  }, "Ver servi\xE7os")))));
}

/** Alternating text + photo block used by five narrative sections. */
function StoryBlock({
  id,
  tone,
  kicker,
  title,
  paragraphs,
  punch,
  photoLabel,
  photoRatio = '4 / 3',
  flip = false,
  paws,
  long = false
}) {
  const grounds = {
    white: {
      background: 'var(--surface-page)'
    },
    tint: {
      background: 'var(--surface-tint)'
    },
    sky: {
      background: 'var(--surface-sky)'
    },
    navy: {
      background: 'var(--gradient-deep)'
    }
  }[tone];
  const onDark = tone === 'navy';
  const onDarkPhoto = onDark ? {
    background: 'rgba(255,255,255,.08)',
    borderColor: 'rgba(255,255,255,.24)'
  } : null;
  const media = /*#__PURE__*/React.createElement(PhotoFrame, {
    ratio: photoRatio,
    label: photoLabel,
    tone: onDark ? 'onDark' : 'light',
    style: onDarkPhoto
  });
  const heading = /*#__PURE__*/React.createElement(SectionHeading, {
    align: "left",
    tone: onDark ? 'onDark' : 'light',
    kicker: kicker,
    title: title
  });
  const body = /*#__PURE__*/React.createElement(React.Fragment, null, paragraphs.map((p, i) => {
    const text = typeof p === 'string' ? p : p.text;
    const strong = typeof p === 'object' && p.strong;
    return /*#__PURE__*/React.createElement("p", {
      key: i,
      style: strong ? {
        margin: 0,
        font: 'var(--type-subheading)',
        fontSize: 'var(--text-xl)',
        color: onDark ? 'var(--white)' : 'var(--navy-800)',
        maxWidth: '44ch'
      } : {
        margin: 0,
        font: 'var(--type-body)',
        color: onDark ? 'var(--sky-200)' : 'var(--text-body)',
        maxWidth: '52ch'
      }
    }, text);
  }), punch ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-subheading)',
      fontSize: 'var(--text-xl)',
      color: onDark ? 'var(--white)' : 'var(--navy-800)',
      maxWidth: '40ch'
    }
  }, punch) : null);
  const text = /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)',
      justifyItems: 'start'
    }
  }, heading, body);
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      position: 'relative',
      overflow: 'hidden',
      padding: 'var(--section-y) var(--gutter)',
      ...grounds
    }
  }, paws ? /*#__PURE__*/React.createElement(PawField, {
    tone: onDark ? 'light' : 'blue',
    density: 5,
    opacity: onDark ? 1.3 : 1
  }) : null, long ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.05fr)',
      gap: 'var(--space-12)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)',
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    align: "left",
    size: "sm",
    tone: onDark ? 'onDark' : 'light',
    kicker: kicker,
    title: title
  }), paragraphs.map((p, i) => {
    const t = typeof p === 'string' ? p : p.text;
    const strong = typeof p === 'object' && p.strong;
    return /*#__PURE__*/React.createElement("p", {
      key: i,
      style: strong ? {
        margin: 0,
        font: 'var(--type-subheading)',
        fontSize: 'var(--text-lg)',
        color: onDark ? 'var(--white)' : 'var(--navy-800)',
        maxWidth: '46ch'
      } : {
        margin: 0,
        font: 'var(--type-body)',
        fontSize: 'var(--text-base)',
        color: onDark ? 'var(--sky-200)' : 'var(--text-body)',
        maxWidth: '52ch'
      }
    }, t);
  })), /*#__PURE__*/React.createElement(PhotoFrame, {
    ratio: "3 / 4",
    label: photoLabel,
    tone: onDark ? 'onDark' : 'light',
    style: {
      ...onDarkPhoto,
      alignSelf: 'start'
    }
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
      gap: 'var(--space-16)',
      alignItems: 'center'
    }
  }, flip ? /*#__PURE__*/React.createElement(React.Fragment, null, media, text) : /*#__PURE__*/React.createElement(React.Fragment, null, text, media)));
}
Object.assign(window, {
  Hero,
  StoryBlock
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/QuoteModal.jsx
try { (() => {
const {
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  Icon,
  Badge
} = window.AmigosDePatasDesignSystem_fa6d51;

/** Orçamento request: a two-step dialog — form, then WhatsApp handoff confirmation. */
function QuoteModal({
  open,
  onClose
}) {
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => {
    if (open) setSent(false);
  }, [open]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 60,
      background: 'rgba(18,41,77,.62)',
      backdropFilter: 'var(--blur-glass)',
      display: 'grid',
      placeItems: 'center',
      padding: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: 'min(520px,100%)',
      maxHeight: '88vh',
      overflow: 'auto',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-lg)',
      padding: 'var(--card-pad-lg)',
      display: 'grid',
      gap: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "sky",
    icon: "paw-print"
  }, "Or\xE7amento"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-heading)',
      fontWeight: 'var(--weight-bold)',
      fontSize: 'var(--text-2xl)',
      color: 'var(--text-title)'
    }
  }, sent ? 'Recebemos seu pedido!' : 'Conte sobre o seu pet')), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Fechar",
    style: {
      all: 'unset',
      cursor: 'pointer',
      color: 'var(--ink-500)',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 22
  }))), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)',
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      color: 'var(--text-body)'
    }
  }, "A gente responde pelo WhatsApp com os servi\xE7os e o valor para o seu pet. Se preferir, chame agora mesmo."), /*#__PURE__*/React.createElement(Button, {
    variant: "whatsapp",
    icon: "message-circle",
    fullWidth: true
  }, "Abrir conversa no WhatsApp"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    onClick: onClose
  }, "Voltar ao site")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Seu nome",
    placeholder: "Como podemos te chamar?"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "WhatsApp",
    placeholder: "(21) 90000-0000",
    hint: "\xC9 por aqui que a gente responde."
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Nome do pet",
    placeholder: "E a ra\xE7a, se quiser contar"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Servi\xE7o",
    options: ['Banho completo', 'Tosa na máquina', 'Tosa na tesoura', 'Tosa higiênica', 'Tosa alta', 'Escovação completa', 'Leva e traz', 'Acessórios']
  }), /*#__PURE__*/React.createElement(Textarea, {
    label: "O que seu pet precisa?",
    rows: 3,
    placeholder: "Conte o jeitinho dele: tranquilo, agitado, medroso\u2026"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    defaultChecked: true,
    label: "Quero receber novidades no WhatsApp"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    size: "lg",
    fullWidth: true,
    onClick: () => setSent(true)
  }, "Pedir or\xE7amento"))));
}
Object.assign(window, {
  QuoteModal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/QuoteModal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
const {
  PawField,
  Button
} = window.AmigosDePatasDesignSystem_fa6d51;
const SERVICES = [{
  title: 'BANHO COMPLETO'
}, {
  title: 'TOSA NA MÁQUINA'
}, {
  title: 'TOSA NA TESOURA'
}, {
  title: 'TOSA HIGIÊNICA'
}, {
  title: 'TOSA ALTA'
}, {
  title: 'ESCOVAÇÃO COMPLETA'
}, {
  title: 'LEVA E TRAZ'
}];
function Services({
  onQuote
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: "servicos",
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--surface-deep)',
      padding: 'var(--section-y) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(PawField, {
    tone: "light",
    density: 6,
    opacity: 1.1
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap: 'var(--space-24)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-6)',
      justifyItems: 'start',
      flex: '0 1 420px'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-heading)',
      fontWeight: 800,
      fontSize: 'var(--text-4xl)',
      lineHeight: 1.1,
      letterSpacing: '-0.015em',
      color: 'var(--white)'
    }
  }, "Servi\xE7os"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: 88,
      height: 3,
      background: 'var(--amber-500)',
      borderRadius: 'var(--radius-pill)'
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      fontSize: 'var(--text-lg)',
      color: 'var(--white)',
      maxWidth: '38ch'
    }
  }, "Tudo para seu pet sair lindo, cheiroso e bem cuidado."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      font: 'var(--type-body)',
      color: 'var(--sky-200)',
      maxWidth: '40ch'
    }
  }, "A gente trabalha com carinho e paci\xEAncia para entregar mais do que um simples banho: um pet limpo, cheiroso, bem escovado e cheio de capricho."), /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    size: "lg",
    icon: "message-circle",
    onClick: onQuote
  }, "Pedir or\xE7amento")), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'grid',
      gap: 'var(--space-5)',
      flex: '0 0 auto'
    }
  }, SERVICES.map(s => /*#__PURE__*/React.createElement("li", {
    key: s.title,
    style: {
      display: 'grid',
      gridTemplateColumns: '10px minmax(0,1fr)',
      gap: 'var(--space-4)',
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      marginTop: 9,
      borderRadius: 'var(--radius-circle)',
      background: 'var(--amber-500)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-subheading)',
      color: 'var(--white)'
    }
  }, s.title))))));
}
Object.assign(window, {
  Services,
  SERVICES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Testimonials.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Ribbon,
  SectionHeading,
  TestimonialCard,
  PhotoFrame,
  Button,
  Badge,
  Icon,
  PawField
} = window.AmigosDePatasDesignSystem_fa6d51;
const QUOTES = [{
  quote: '“NÃO CONFIO EM MAIS NINGUÉM.”',
  note: 'É esse tipo de confiança que queremos conquistar.',
  author: 'Cliente Amigos de Patas'
}, {
  quote: '“TEM MUITO CUIDADO E CARINHO COM OS PETS.”',
  note: 'Porque carinho não deve ficar só no discurso. Ele precisa aparecer no atendimento.',
  author: 'Cliente Amigos de Patas'
}, {
  quote: '“RECEBI FOTINHAS DELE PRA VER COMO ELE ESTAVA.”',
  note: 'Você também merece ficar tranquilo enquanto seu pet está com a gente.',
  author: 'Cliente Amigos de Patas'
}, {
  quote: '“QUANDO VOLTARAM ESTAVAM LINDOS E CHEIROSOS.”',
  note: 'No final, é isso que você quer: buscar seu pet e amar o resultado.',
  author: 'Cliente Amigos de Patas'
}];
function Testimonials() {
  return /*#__PURE__*/React.createElement("section", {
    id: "depoimentos",
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--surface-page)',
      padding: 'var(--section-y) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'grid',
      gap: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-6)',
      justifyItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Ribbon, {
    tone: "sky",
    icon: "heart"
  }, "Depoimentos"), /*#__PURE__*/React.createElement(SectionHeading, {
    title: "QUEM CONHECE, CONFIA"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
      gap: 'var(--space-6)'
    }
  }, QUOTES.map(q => /*#__PURE__*/React.createElement(TestimonialCard, _extends({
    key: q.quote
  }, q))))));
}
function Instagram() {
  const shots = ['Antes e depois', 'Pet finalizado', 'Bastidores do banho', 'Acessório temático', 'Tosa na tesoura', 'Cliente e pet'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--surface-tint)',
      padding: 'var(--section-y) var(--gutter)'
    }
  }, /*#__PURE__*/React.createElement(PawField, {
    tone: "blue",
    density: 4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: 'var(--container)',
      margin: '0 auto',
      display: 'grid',
      gap: 'var(--space-10)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 'var(--space-5)',
      justifyItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "blue",
    icon: "instagram"
  }, "@amigosdepatasesteticaanimal"), /*#__PURE__*/React.createElement(SectionHeading, {
    title: "VEJA QUEM J\xC1 PASSOU POR AQUI \uD83D\uDC36\uD83D\uDC31",
    lead: "Um pouco dos nossos clientes, dos nossos trabalhos e daqueles momentos que fazem a gente amar ainda mais o que faz."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))',
      gap: 'var(--space-4)'
    }
  }, shots.map(s => /*#__PURE__*/React.createElement(PhotoFrame, {
    key: s,
    ratio: "1 / 1",
    label: s
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    icon: "instagram",
    href: "https://instagram.com/amigosdepatasesteticaanimal"
  }, "Seguir no Instagram"))));
}
Object.assign(window, {
  Testimonials,
  Instagram,
  QUOTES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Testimonials.jsx", error: String((e && e.message) || e) }); }

__ds_ns.CircleFrame = __ds_scope.CircleFrame;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.PawField = __ds_scope.PawField;

__ds_ns.PhotoFrame = __ds_scope.PhotoFrame;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Ribbon = __ds_scope.Ribbon;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.FaqItem = __ds_scope.FaqItem;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.TestimonialCard = __ds_scope.TestimonialCard;

})();
