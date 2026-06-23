/* @ds-bundle: {"format":3,"namespace":"TelcoXDesignSystem_f10e1d","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Modal","sourcePath":"components/feedback/Modal.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"MapPanel","sourcePath":"components/product/MapPanel.jsx"},{"name":"ProductCard","sourcePath":"components/product/ProductCard.jsx"},{"name":"ProviderRow","sourcePath":"components/product/ProviderRow.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"44f61fc235e3","components/core/Button.jsx":"7aa8e9d3b370","components/core/Card.jsx":"6da6e80abf44","components/feedback/Modal.jsx":"f529333aa15b","components/forms/Input.jsx":"381362716630","components/product/MapPanel.jsx":"377b23d9e03a","components/product/ProductCard.jsx":"f1026e1dbc86","components/product/ProviderRow.jsx":"cb386dd542f3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TelcoXDesignSystem_f10e1d = window.TelcoXDesignSystem_f10e1d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function Badge({
  variant,
  label,
  dot = true
}) {
  const configs = {
    active: {
      bg: 'var(--status-active-bg)',
      text: 'var(--status-active-text)',
      dotColor: 'var(--status-active-dot)',
      defaultLabel: 'Active'
    },
    previously: {
      bg: 'var(--status-prev-bg)',
      text: 'var(--status-prev-text)',
      dotColor: 'var(--status-prev-dot)',
      defaultLabel: 'Previously connected'
    },
    never: {
      bg: 'var(--status-never-bg)',
      text: 'var(--status-never-text)',
      dotColor: 'var(--status-never-dot)',
      defaultLabel: 'Never connected'
    },
    green: {
      bg: 'var(--rag-green-bg)',
      text: 'var(--rag-green-text)',
      dotColor: 'var(--rag-green-text)',
      defaultLabel: 'Green'
    },
    amber: {
      bg: 'var(--rag-amber-bg)',
      text: 'var(--rag-amber-text)',
      dotColor: 'var(--rag-amber-text)',
      defaultLabel: 'Amber'
    },
    red: {
      bg: 'var(--rag-red-bg)',
      text: 'var(--rag-red-text)',
      dotColor: 'var(--rag-red-text)',
      defaultLabel: 'Red'
    }
  };
  const cfg = configs[variant] || configs.active;
  const displayLabel = label || cfg.defaultLabel;
  return React.createElement('span', {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      background: cfg.bg,
      color: cfg.text,
      fontFamily: 'var(--font-sans)',
      fontSize: '13px',
      fontWeight: 500,
      lineHeight: '18px',
      padding: '4px 10px',
      borderRadius: 'var(--radius-badge)',
      whiteSpace: 'nowrap'
    }
  }, dot && React.createElement('span', {
    style: {
      width: '7px',
      height: '7px',
      borderRadius: '50%',
      background: cfg.dotColor,
      flexShrink: 0
    }
  }), displayLabel);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  children,
  type = 'button',
  fullWidth = false
}) {
  const [hovered, setHovered] = React.useState(false);
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'var(--font-sans)',
    fontWeight: 500,
    borderRadius: 'var(--radius-input)',
    border: '1.5px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'background 0.15s, border-color 0.15s, box-shadow 0.15s, opacity 0.15s',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : undefined,
    opacity: disabled ? 0.5 : 1,
    boxSizing: 'border-box'
  };
  const sizes = {
    sm: {
      fontSize: '14px',
      lineHeight: '20px',
      padding: '8px 16px',
      minHeight: '36px'
    },
    md: {
      fontSize: '15px',
      lineHeight: '24px',
      padding: '10px 20px',
      minHeight: '44px'
    },
    lg: {
      fontSize: '16px',
      lineHeight: '24px',
      padding: '14px 28px',
      minHeight: '52px'
    }
  };
  const variants = {
    primary: {
      background: hovered && !disabled ? '#0E5CD8' : 'var(--color-blue)',
      color: '#FFFFFF',
      borderColor: hovered && !disabled ? '#0E5CD8' : 'var(--color-blue)'
    },
    secondary: {
      background: hovered && !disabled ? 'var(--color-bg-page)' : 'var(--color-bg-surface)',
      color: 'var(--color-blue)',
      borderColor: 'var(--color-blue)'
    },
    ghost: {
      background: hovered && !disabled ? 'rgba(20, 110, 245, 0.06)' : 'transparent',
      color: 'var(--color-blue)',
      borderColor: 'transparent'
    }
  };
  return React.createElement('button', {
    type,
    disabled,
    onClick: disabled ? undefined : onClick,
    style: {
      ...base,
      ...sizes[size],
      ...variants[variant]
    },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false)
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function Card({
  heading,
  children,
  action,
  style: styleProp
}) {
  return React.createElement('div', {
    style: {
      background: 'var(--color-bg-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-card)',
      padding: 'var(--card-padding)',
      ...styleProp
    }
  }, heading && React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-card-heading)',
      fontWeight: 650,
      lineHeight: 'var(--lh-card-heading)',
      color: 'var(--color-text-body)',
      marginBottom: '12px'
    }
  }, heading), children, action && React.createElement('div', {
    style: {
      marginTop: '16px'
    }
  }, action));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Modal.jsx
try { (() => {
function Modal({
  title,
  children,
  onClose,
  actions
}) {
  return React.createElement('div', {
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': title ? 'modal-heading' : undefined,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(16,42,67,0.55)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px'
    }
  }, React.createElement('div', {
    style: {
      background: 'var(--color-bg-surface)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-modal)',
      padding: '32px',
      maxWidth: '440px',
      width: '100%',
      position: 'relative'
    }
  },
  // Close button
  onClose && React.createElement('button', {
    onClick: onClose,
    'aria-label': 'Close dialog',
    style: {
      position: 'absolute',
      top: '14px',
      right: '14px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: 'var(--color-text-muted)',
      fontSize: '22px',
      lineHeight: 1,
      padding: '4px 8px',
      borderRadius: '4px',
      fontFamily: 'var(--font-sans)'
    }
  }, '×'),
  // Title
  title && React.createElement('h2', {
    id: 'modal-heading',
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-section-heading)',
      fontWeight: 700,
      lineHeight: 'var(--lh-section-heading)',
      color: 'var(--color-text-body)',
      margin: '0 0 10px',
      paddingRight: onClose ? '32px' : 0
    }
  }, title),
  // Body
  children && React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '15px',
      lineHeight: '22px',
      color: 'var(--color-text-muted)',
      marginBottom: actions ? '24px' : 0
    }
  }, children),
  // Actions row
  actions && React.createElement('div', {
    style: {
      display: 'flex',
      gap: '10px',
      justifyContent: 'flex-end'
    }
  }, actions)));
}
Object.assign(__ds_scope, { Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Modal.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  value,
  onChange,
  error,
  suggestions = [],
  id
}) {
  const [inputId] = React.useState(() => id || 'input-' + Math.random().toString(36).slice(2));
  const [focused, setFocused] = React.useState(false);
  const [showSugg, setShowSugg] = React.useState(false);
  const borderColor = error ? 'var(--color-alert)' : focused ? 'var(--color-blue)' : 'var(--color-border)';
  return React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      position: 'relative'
    }
  }, label && React.createElement('label', {
    htmlFor: inputId,
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-label)',
      fontWeight: 500,
      lineHeight: 'var(--lh-label)',
      color: 'var(--color-text-body)'
    }
  }, label), React.createElement('input', {
    id: inputId,
    type: 'text',
    placeholder,
    value,
    onChange,
    onFocus: () => {
      setFocused(true);
      setShowSugg(true);
    },
    onBlur: () => {
      setFocused(false);
      setTimeout(() => setShowSugg(false), 150);
    },
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-body)',
      lineHeight: 'var(--lh-body)',
      color: 'var(--color-text-body)',
      background: 'var(--color-bg-surface)',
      border: '1.5px solid ' + borderColor,
      borderRadius: 'var(--radius-input)',
      padding: '10px 14px',
      minHeight: 'var(--touch-min)',
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      transition: 'border-color 0.15s, box-shadow 0.15s'
    }
  }), error && React.createElement('span', {
    role: 'alert',
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-label)',
      color: 'var(--color-alert)',
      lineHeight: 'var(--lh-label)'
    }
  }, error), showSugg && suggestions.length > 0 && React.createElement('ul', {
    style: {
      position: 'absolute',
      top: 'calc(100% + 4px)',
      left: 0,
      right: 0,
      background: 'var(--color-bg-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-input)',
      boxShadow: 'var(--shadow-dropdown)',
      listStyle: 'none',
      margin: 0,
      padding: '4px 0',
      zIndex: 100
    }
  }, suggestions.map((s, i) => React.createElement('li', {
    key: i,
    onMouseDown: () => onChange && onChange({
      target: {
        value: s
      }
    }),
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-body)',
      color: 'var(--color-text-body)',
      padding: '10px 14px',
      cursor: 'pointer'
    }
  }, s))));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/product/MapPanel.jsx
try { (() => {
function MapPanel({
  address,
  coordinates
}) {
  const coordText = coordinates || '33.8688° S, 151.2093° E';
  return React.createElement('div', {
    role: 'img',
    'aria-label': 'Map showing pin at ' + address + '. Coordinates: ' + coordText + '.',
    style: {
      width: '100%',
      aspectRatio: '16/9',
      borderRadius: 'var(--radius-card)',
      border: '1px solid var(--color-border)',
      overflow: 'hidden',
      position: 'relative',
      background: '#D8E8F2',
      backgroundImage: 'linear-gradient(rgba(150,180,210,.3) 1px, transparent 1px),' + 'linear-gradient(90deg, rgba(150,180,210,.3) 1px, transparent 1px)',
      backgroundSize: '52px 52px',
      flexShrink: 0
    }
  },
  // Horizontal road
  React.createElement('div', {
    style: {
      position: 'absolute',
      top: '60%',
      left: 0,
      right: 0,
      height: 10,
      background: 'rgba(255,255,255,.58)'
    }
  }),
  // Vertical road
  React.createElement('div', {
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: '43%',
      width: 9,
      background: 'rgba(255,255,255,.58)'
    }
  }),
  // Pin drop shadow
  React.createElement('div', {
    style: {
      position: 'absolute',
      top: 'calc(33% + 8px)',
      left: 'calc(45% - 6px)',
      width: 20,
      height: 6,
      background: 'rgba(0,0,0,.18)',
      borderRadius: '50%',
      filter: 'blur(3px)'
    }
  }),
  // Pin
  React.createElement('div', {
    style: {
      position: 'absolute',
      top: '33%',
      left: '45%',
      transform: 'translate(-50%, -100%)'
    }
  }, React.createElement('div', {
    style: {
      width: 28,
      height: 28,
      background: 'var(--color-blue)',
      borderRadius: '50% 50% 50% 4px',
      transform: 'rotate(-45deg)',
      border: '3px solid #fff',
      boxShadow: '0 3px 12px rgba(0,0,0,.28)'
    }
  })),
  // Address label
  React.createElement('div', {
    style: {
      position: 'absolute',
      top: '47%',
      left: '50%',
      transform: 'translateX(-50%)',
      background: '#fff',
      border: '1px solid var(--color-border)',
      borderRadius: 6,
      padding: '6px 14px',
      fontSize: 13,
      fontWeight: 500,
      fontFamily: 'var(--font-sans)',
      color: 'var(--color-text-body)',
      boxShadow: '0 2px 8px rgba(0,0,0,.12)',
      whiteSpace: 'nowrap'
    }
  }, address),
  // Coordinate fallback
  React.createElement('div', {
    style: {
      position: 'absolute',
      bottom: 8,
      left: 8,
      background: 'rgba(255,255,255,.82)',
      borderRadius: 4,
      padding: '3px 8px',
      fontSize: 11,
      fontFamily: 'var(--font-sans)',
      color: 'var(--color-text-muted)'
    }
  }, coordText));
}
Object.assign(__ds_scope, { MapPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/product/MapPanel.jsx", error: String((e && e.message) || e) }); }

// components/product/ProductCard.jsx
try { (() => {
function ProductCard({
  productName,
  technology,
  technologyLabel,
  downloadSpeed,
  uploadSpeed,
  monthlyPrice,
  onChoose,
  featured = false
}) {
  const [hovered, setHovered] = React.useState(false);
  return React.createElement('div', {
    style: {
      background: 'var(--color-bg-surface)',
      border: featured ? '2px solid var(--color-blue)' : '1px solid var(--color-border)',
      borderRadius: 'var(--radius-card)',
      boxShadow: hovered ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      transition: 'box-shadow 0.15s'
    },
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false)
  },
  // Header: name + tech badge
  React.createElement('div', null, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '18px',
      fontWeight: 650,
      lineHeight: '26px',
      color: 'var(--color-text-body)',
      marginBottom: '6px'
    }
  }, productName), React.createElement('span', {
    style: {
      display: 'inline-block',
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      fontWeight: 500,
      color: 'var(--status-active-text)',
      background: 'var(--status-active-bg)',
      padding: '2px 8px',
      borderRadius: '4px'
    }
  }, technologyLabel || technology)),
  // Speed row
  React.createElement('div', {
    style: {
      display: 'flex',
      gap: '24px'
    }
  }, React.createElement('div', null, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: 'var(--color-text-muted)',
      marginBottom: '2px'
    }
  }, 'Download'), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '22px',
      fontWeight: 700,
      color: 'var(--color-text-body)'
    }
  }, downloadSpeed, React.createElement('span', {
    style: {
      fontSize: '13px',
      fontWeight: 400,
      marginLeft: '3px'
    }
  }, 'Mbps'))), React.createElement('div', null, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: 'var(--color-text-muted)',
      marginBottom: '2px'
    }
  }, 'Upload'), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '22px',
      fontWeight: 700,
      color: 'var(--color-text-body)'
    }
  }, uploadSpeed, React.createElement('span', {
    style: {
      fontSize: '13px',
      fontWeight: 400,
      marginLeft: '3px'
    }
  }, 'Mbps')))),
  // Price + CTA
  React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginTop: 'auto'
    }
  }, React.createElement('div', null, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '12px',
      color: 'var(--color-text-muted)',
      marginBottom: '2px'
    }
  }, 'Per month'), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '28px',
      fontWeight: 700,
      color: 'var(--color-text-body)',
      lineHeight: 1
    }
  }, '$' + monthlyPrice)), React.createElement('button', {
    onClick: onChoose,
    style: {
      background: 'var(--color-blue)',
      color: '#fff',
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      fontWeight: 500,
      border: 'none',
      borderRadius: 'var(--radius-input)',
      padding: '10px 18px',
      minHeight: '44px',
      cursor: 'pointer'
    }
  }, 'Choose this plan')));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/product/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/product/ProviderRow.jsx
try { (() => {
function ProviderRow({
  providerName,
  productSummary,
  onSignUp
}) {
  const [hovered, setHovered] = React.useState(false);
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '16px',
      padding: '16px 20px',
      background: 'var(--color-bg-surface)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-card)'
    }
  },
  // Provider info
  React.createElement('div', {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '16px',
      fontWeight: 600,
      color: 'var(--color-text-body)',
      marginBottom: productSummary ? '3px' : 0,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, providerName), productSummary && React.createElement('div', {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      color: 'var(--color-text-muted)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, productSummary)),
  // Sign-up button
  React.createElement('button', {
    onClick: onSignUp,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    style: {
      background: hovered ? 'var(--color-bg-page)' : 'var(--color-bg-surface)',
      color: 'var(--color-blue)',
      fontFamily: 'var(--font-sans)',
      fontSize: '14px',
      fontWeight: 500,
      border: '1.5px solid var(--color-blue)',
      borderRadius: 'var(--radius-input)',
      padding: '8px 18px',
      minHeight: '40px',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
      flexShrink: 0,
      transition: 'background 0.15s'
    }
  }, 'Sign up'));
}
Object.assign(__ds_scope, { ProviderRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/product/ProviderRow.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.MapPanel = __ds_scope.MapPanel;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.ProviderRow = __ds_scope.ProviderRow;

})();
