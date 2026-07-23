import { useEffect, useState, type ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/account/Template.useInitialize";
import type { TemplateProps } from "keycloakify/account/TemplateProps";
import { useColorMode } from "../theme/ColorMode";
import {
    Paper,
    Alert,
    IconButton,
    Avatar,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Typography,
    Divider,
    Box
} from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import DevicesOtherOutlinedIcon from "@mui/icons-material/DevicesOtherOutlined";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { tokens } from "../theme/tokens";
import { getRealmNameFromAccountUrl } from "./realmName";

/**
 * Full custom replacement for Keycloakify's default account Template — mirrors the
 * Sidebar + Navbar + Card shell from Sistema-DiseñoUX (app/components/{Sidebar,Navbar,Card}.tsx)
 * instead of Keycloak's Bootstrap-based admin console layout. Layout is Tailwind utilities
 * (same classes the design system's own Sidebar/Navbar use); the content card and the
 * navbar's interactive controls (dark mode toggle, user menu) are MUI.
 *
 * Simplification: locale switcher and the "back to application" referrer link are
 * intentionally not ported — out of scope for this visual POC.
 */
export default function Template(props: TemplateProps<KcContext, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, active, children } = props;

    const { msg, msgStr } = i18n;
    const { url, features, realm, message, account } = kcContext;

    useEffect(() => {
        document.title = msgStr("accountManagementTitle");
    }, []);

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    const { mode, toggleColorMode } = useColorMode();
    const darkMode = mode === "dark";
    const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);
    const [collapsed, setCollapsed] = useState(false);

    if (!isReadyToRender) {
        return null;
    }

    // Keeps the Tailwind dark: classes (sidebar/navbar bg) in sync with the MUI theme's mode.
    const toggleDarkMode = () => {
        document.documentElement.classList.toggle("dark", !darkMode);
        toggleColorMode();
    };

    const navItems: { id: string; label: ReactNode; labelText: string; href: string; show: boolean; icon: ReactNode }[] = [
        {
            id: "account",
            label: msg("account"),
            labelText: msgStr("account"),
            href: url.accountUrl,
            show: true,
            icon: <PersonOutlineOutlinedIcon fontSize="small" />
        },
        {
            id: "password",
            label: msg("password"),
            labelText: msgStr("password"),
            href: url.passwordUrl,
            show: features.passwordUpdateSupported,
            icon: <LockOutlinedIcon fontSize="small" />
        },
        {
            id: "totp",
            label: msg("authenticator"),
            labelText: msgStr("authenticator"),
            href: url.totpUrl,
            show: true,
            icon: <VerifiedUserOutlinedIcon fontSize="small" />
        },
        {
            id: "social",
            label: msg("federatedIdentity"),
            labelText: msgStr("federatedIdentity"),
            href: url.socialUrl,
            show: features.identityFederation,
            icon: <LinkOutlinedIcon fontSize="small" />
        },
        {
            id: "sessions",
            label: msg("sessions"),
            labelText: msgStr("sessions"),
            href: url.sessionsUrl,
            show: true,
            icon: <DevicesOtherOutlinedIcon fontSize="small" />
        },
        {
            id: "applications",
            label: msg("applications"),
            labelText: msgStr("applications"),
            href: url.applicationsUrl,
            show: true,
            icon: <AppsOutlinedIcon fontSize="small" />
        },
        {
            id: "log",
            label: msg("log"),
            labelText: msgStr("log"),
            href: url.logUrl,
            show: features.log,
            icon: <HistoryOutlinedIcon fontSize="small" />
        },
        {
            id: "authorization",
            label: msg("myResources"),
            labelText: msgStr("myResources"),
            href: url.resourceUrl,
            show: realm.userManagedAccessAllowed && features.authorization,
            icon: <FolderSharedOutlinedIcon fontSize="small" />
        }
    ];

    const realmName = getRealmNameFromAccountUrl(url.accountUrl) ?? msgStr("accountManagementTitle");

    const displayName = [account.firstName, account.lastName].filter(Boolean).join(" ") || account.username || "";
    const initials =
        ((account.firstName?.[0] ?? "") + (account.lastName?.[0] ?? "")).toUpperCase() ||
        (account.username?.[0] ?? "U").toUpperCase();

    return (
        <div className="flex min-h-screen bg-background dark:bg-[#151515]">
            {/* Sidebar */}
            <aside
                className={`flex flex-col shrink-0 overflow-hidden bg-card border-r border-border dark:bg-[#1F1F1F] dark:border-[#2E2E2E] transition-[width] duration-200 ${
                    collapsed ? "w-18" : "w-60"
                }`}
            >
                <div
                    className={`flex items-center border-b border-border dark:border-[#2E2E2E] ${
                        collapsed ? "justify-center px-2 py-4" : "justify-between px-4 py-4"
                    }`}
                >
                    {!collapsed && (
                        <img
                            src={`${import.meta.env.BASE_URL}img/LOGOFINAL.webp`}
                            alt="Logo IOC"
                            className="w-35 h-auto"
                        />
                    )}
                    <IconButton
                        size="small"
                        onClick={() => setCollapsed(v => !v)}
                        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                    >
                        <ChevronLeftIcon
                            fontSize="small"
                            sx={{
                                transform: collapsed ? "rotate(180deg)" : "none",
                                transition: `transform ${tokens.transition.base}`
                            }}
                        />
                    </IconButton>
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
                                    title={collapsed ? item.labelText : undefined}
                                    className={`flex items-center w-full py-3 text-sm rounded-lg transition-all duration-200 no-underline ${
                                        collapsed ? "justify-center px-2" : "gap-3 px-4"
                                    } ${isActive ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground hover:bg-muted"}`}
                                >
                                    {item.icon}
                                    {!collapsed && item.label}
                                </a>
                            );
                        })}
                </nav>
            </aside>

            {/* Main column */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Navbar */}
                <header className="sticky top-0 z-40 h-14 px-6 flex items-center justify-between bg-card border-b border-border dark:bg-[#1F1F1F] dark:border-[#2E2E2E]">
                    <Typography variant="h6" sx={{ fontWeight: tokens.font.weight.semibold, color: "text.primary" }}>
                        {realmName}
                    </Typography>

                    <div className="flex items-center gap-2">
                        <IconButton onClick={toggleDarkMode} aria-label="Toggle dark mode">
                            {darkMode ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
                        </IconButton>

                        <IconButton onClick={event => setUserMenuAnchor(event.currentTarget)} aria-label="User menu">
                            <Avatar sx={{ width: 32, height: 32, bgcolor: tokens.color.primary, fontSize: 14 }}>
                                {initials}
                            </Avatar>
                        </IconButton>

                        <Menu anchorEl={userMenuAnchor} open={!!userMenuAnchor} onClose={() => setUserMenuAnchor(null)}>
                            <Box sx={{ px: 2, py: 1, minWidth: 220 }}>
                                <Typography variant="body2" sx={{ fontWeight: tokens.font.weight.semibold }}>
                                    {displayName}
                                </Typography>
                                {account.email && (
                                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                                        {account.email}
                                    </Typography>
                                )}
                            </Box>

                            <Divider />

                            {navItems
                                .filter(item => item.show)
                                .map(item => (
                                    <MenuItem key={item.id} component="a" href={item.href} onClick={() => setUserMenuAnchor(null)}>
                                        <ListItemIcon>{item.icon}</ListItemIcon>
                                        <ListItemText>{item.label}</ListItemText>
                                    </MenuItem>
                                ))}

                            <Divider />

                            <MenuItem component="a" href={url.getLogoutUrl()}>
                                <ListItemIcon>
                                    <LogoutOutlinedIcon fontSize="small" />
                                </ListItemIcon>
                                <ListItemText>{msg("doSignOut")}</ListItemText>
                            </MenuItem>
                        </Menu>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 p-8">
                    <div className="flex flex-col gap-5">
                        {message !== undefined && (
                            <Alert severity={message.type}>
                                <span dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
                            </Alert>
                        )}

                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 3, md: 5 },
                                borderRadius: tokens.radius.lg,
                                border: "1px solid",
                                borderColor: "divider",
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
