import { useEffect, useState, type ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/account/Template.useInitialize";
import type { TemplateProps } from "keycloakify/account/TemplateProps";
import { useColorMode } from "../theme/ColorMode";
import {
    Box,
    ListItemIcon,
    ListItemText,
    Typography,
    Paper,
    Alert,
    IconButton,
    Avatar,
    Menu,
    MenuItem,
    Divider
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

    const colors = darkMode ? tokens.darkColor : tokens.color;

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
        <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: colors.background }}>
            {/* Sidebar */}
            <Box
                component="aside"
                sx={{
                    width: collapsed ? 72 : 240,
                    flexShrink: 0,
                    backgroundColor: colors.card,
                    borderRight: `1px solid ${colors.border}`,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    transition: `width ${tokens.transition.base}`
                }}
            >
                <Box
                    sx={{
                        px: collapsed ? 1 : 3,
                        py: 2,
                        borderBottom: `1px solid ${colors.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: collapsed ? "center" : "space-between"
                    }}
                >
                    {!collapsed && (
                        <Box
                            component="img"
                            src={`${import.meta.env.BASE_URL}img/LOGOFINAL.webp`}
                            alt="Logo IOC"
                            sx={{ width: 140, height: "auto" }}
                        />
                    )}
                    <IconButton
                        size="small"
                        onClick={() => setCollapsed(v => !v)}
                        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        sx={{ color: colors.foreground }}
                    >
                        <ChevronLeftIcon
                            fontSize="small"
                            sx={{
                                transform: collapsed ? "rotate(180deg)" : "none",
                                transition: `transform ${tokens.transition.base}`
                            }}
                        />
                    </IconButton>
                </Box>
                <Box sx={{ p: 1.5, flex: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
                    {navItems
                        .filter(item => item.show)
                        .map(item => {
                            const isActive = item.id === active;
                            return (
                                <Box
                                    key={item.id}
                                    component="a"
                                    href={item.href}
                                    title={collapsed ? item.labelText : undefined}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: collapsed ? "center" : "flex-start",
                                        gap: collapsed ? 0 : 1.5,
                                        width: "100%",
                                        boxSizing: "border-box",
                                        px: collapsed ? 1 : 2,
                                        py: 1.5,
                                        fontSize: tokens.font.size.sm,
                                        lineHeight: "1.25rem",
                                        borderRadius: tokens.radius.md,
                                        textDecoration: "none",
                                        transition: `all ${tokens.transition.base}`,
                                        color: isActive ? tokens.color.primaryForeground : colors.foreground,
                                        backgroundColor: isActive ? tokens.color.primary : "transparent",
                                        boxShadow: isActive ? tokens.shadow.sm : "none",
                                        "&:hover": {
                                            backgroundColor: isActive ? tokens.color.primaryHover : colors.muted
                                        }
                                    }}
                                >
                                    {item.icon}
                                    {!collapsed && item.label}
                                </Box>
                            );
                        })}
                </Box>
            </Box>

            {/* Main column */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
                {/* Navbar */}
                <Box
                    component="header"
                    sx={{
                        height: 56,
                        px: 3,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        backgroundColor: colors.card,
                        borderBottom: `1px solid ${colors.border}`
                    }}
                >
                    <Typography variant="h6" sx={{ fontWeight: tokens.font.weight.semibold, color: colors.foreground }}>
                        {realmName}
                    </Typography>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <IconButton onClick={toggleColorMode} aria-label="Toggle dark mode" sx={{ color: colors.foreground }}>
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
                    </Box>
                </Box>

                {/* Content */}
                <Box component="main" sx={{ flex: 1, p: 4 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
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
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
