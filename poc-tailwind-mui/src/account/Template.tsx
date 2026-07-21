import { useEffect, type ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/account/Template.useInitialize";
import type { TemplateProps } from "keycloakify/account/TemplateProps";
import { Paper, Alert } from "@mui/material";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { tokens } from "../theme/tokens";

/**
 * Full custom replacement for Keycloakify's default account Template — mirrors the
 * Sidebar + Navbar + Card shell from Sistema-DiseñoUX (app/components/{Sidebar,Navbar,Card}.tsx)
 * instead of Keycloak's Bootstrap-based admin console layout. Layout is Tailwind utilities
 * (same classes the design system's own Sidebar/Navbar use); the content card is MUI Paper.
 *
 * Simplification: locale switcher and the "back to application" referrer link are
 * intentionally not ported — out of scope for this visual POC.
 */
export default function Template(props: TemplateProps<KcContext, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, active, children } = props;

    const { msg, msgStr } = i18n;
    const { url, features, realm, message } = kcContext;

    useEffect(() => {
        document.title = msgStr("accountManagementTitle");
    }, []);

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    const navItems: { id: string; label: ReactNode; href: string; show: boolean }[] = [
        { id: "account", label: msg("account"), href: url.accountUrl, show: true },
        { id: "password", label: msg("password"), href: url.passwordUrl, show: features.passwordUpdateSupported },
        { id: "totp", label: msg("authenticator"), href: url.totpUrl, show: true },
        { id: "social", label: msg("federatedIdentity"), href: url.socialUrl, show: features.identityFederation },
        { id: "sessions", label: msg("sessions"), href: url.sessionsUrl, show: true },
        { id: "applications", label: msg("applications"), href: url.applicationsUrl, show: true },
        { id: "log", label: msg("log"), href: url.logUrl, show: features.log },
        {
            id: "authorization",
            label: msg("myResources"),
            href: url.resourceUrl,
            show: realm.userManagedAccessAllowed && features.authorization
        }
    ];

    return (
        <div className="flex min-h-screen bg-background">
            {/* Sidebar */}
            <aside className="flex flex-col w-60 shrink-0 bg-card border-r border-border">
                <div className="px-6 py-4 border-b border-border">
                    {/* <span className="font-bold text-foreground">{msgStr("accountManagementTitle")}</span> */}
                    <img
                        src={`${import.meta.env.BASE_URL}img/LOGOFINAL.webp`}
                        alt="Logo IOC"
                        className="w-40 h-auto mx-auto"
                    />
                </div>
                <nav className="flex-1 p-3 space-y-1">
                    {navItems
                        .filter(item => item.show)
                        .map(item => {
                            const isActive = item.id === active;
                            return (
                                <a
                                    key={item.id}
                                    href={item.href}
                                    className={`block w-full px-3 py-2.5 text-sm rounded-lg transition-all duration-200 no-underline ${
                                        isActive
                                            ? "bg-primary text-primary-foreground shadow-sm"
                                            : "text-foreground hover:bg-muted"
                                    }`}
                                >
                                    {item.label}
                                </a>
                            );
                        })}
                </nav>
            </aside>

            {/* Main column */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Navbar */}
                <header className="sticky top-0 z-40 h-14 px-6 flex items-center justify-between bg-card border-b border-border">
                    <span className="font-semibold text-foreground">{navItems.find(item => item.id === active)?.label}</span>
                    <a href={url.getLogoutUrl()} className="text-foreground hover:text-primary transition-colors no-underline">
                        {msg("doSignOut")}
                    </a>
                </header>

                {/* Content */}
                <main className="flex-1 p-8">
                    <div className="max-w-[720px] mx-auto flex flex-col gap-5">
                        {message !== undefined && (
                            <Alert severity={message.type}>
                                <span dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
                            </Alert>
                        )}

                        <Paper
                            elevation={0}
                            sx={{
                                p: 4,
                                borderRadius: tokens.radius.lg,
                                border: `1px solid ${tokens.color.border}`,
                                boxShadow: tokens.shadow.md
                            }}
                        >
                            {children}
                        </Paper>
                    </div>
                </main>
            </div>
        </div>
    );
}
