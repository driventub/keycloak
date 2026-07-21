/**
 * Design tokens mirrored from Sistema-DiseñoUX/styles/theme.css (Business IT design system).
 * Keep in sync manually if the source of truth changes — light mode only, matching the
 * existing Keycloak themes which force `darkMode=false`.
 *
 * These same values are duplicated as CSS custom properties in src/styles/tailwind.css so
 * Tailwind utilities (bg-primary, text-foreground, rounded-lg, ...) and the MUI theme below
 * stay visually identical.
 */
export const tokens = {
    color: {
        brandGreen: "#A3C243",
        brandGray: "#606161",
        background: "#FFFFFF",
        foreground: "#606161",
        card: "#FFFFFF",
        primary: "#A3C243",
        primaryForeground: "#FFFFFF",
        primaryHover: "#8FAD38",
        primaryActive: "#7A962F",
        secondary: "#606161",
        secondaryForeground: "#FFFFFF",
        secondaryHover: "#4D4D4E",
        secondaryActive: "#3A3A3B",
        muted: "#F5F5F5",
        mutedForeground: "#8B8B8C",
        destructive: "#DC2626",
        success: "#A3C243",
        warning: "#F59E0B",
        info: "#3B82F6",
        border: "#E5E5E5",
        inputFocus: "#A3C243"
    },
    font: {
        family: "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        weight: { light: 300, normal: 400, semibold: 600, bold: 700 },
        size: {
            xs: "0.75rem",
            sm: "0.875rem",
            base: "1rem",
            lg: "1.125rem",
            xl: "1.25rem",
            xl2: "1.5rem",
            xl3: "1.875rem",
            xl4: "2.25rem"
        }
    },
    spacing: {
        xs: "0.25rem",
        sm: "0.5rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2rem",
        xl2: "3rem",
        xl3: "4rem"
    },
    radius: {
        sm: "0.25rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        full: "9999px"
    },
    shadow: {
        sm: "0 1px 2px 0 rgba(96, 97, 97, 0.05)",
        md: "0 4px 6px -1px rgba(96, 97, 97, 0.1), 0 2px 4px -1px rgba(96, 97, 97, 0.06)",
        lg: "0 10px 15px -3px rgba(96, 97, 97, 0.1), 0 4px 6px -2px rgba(96, 97, 97, 0.05)"
    },
    transition: {
        fast: "150ms ease-in-out",
        base: "200ms ease-in-out",
        slow: "300ms ease-in-out"
    },
    gradient: {
        // Brand green, dark-to-light diagonal — used behind the login card only. Mirrored as
        // --gradient-login in src/styles/tailwind.css for the Tailwind-side Template.
        login: "linear-gradient(135deg, #2F3A12 0%, #55651F 45%, #7A962F 70%, #A3C243 100%)"
    }
} as const;
