export const radius = {
    sm: "0.25rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
    full: "9999px"
} as const;

export const shadow = {
    sm: "0 1px 2px 0 rgba(96, 97, 97, 0.05)",
    md: "0 4px 6px -1px rgba(96, 97, 97, 0.1), 0 2px 4px -1px rgba(96, 97, 97, 0.06)",
    lg: "0 10px 15px -3px rgba(96, 97, 97, 0.1), 0 4px 6px -2px rgba(96, 97, 97, 0.05)"
} as const;

export const transition = {
    fast: "150ms ease-in-out",
    base: "200ms ease-in-out",
    slow: "300ms ease-in-out"
} as const;

export const breakpoints = {
    xs: 0,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280
} as const;
