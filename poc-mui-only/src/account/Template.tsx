import { useEffect, type ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/account/Template.useInitialize";
import type { TemplateProps } from "keycloakify/account/TemplateProps";
import { Box, List, ListItemButton, ListItemText, Typography, Paper, Alert, Link } from "@mui/material";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { tokens } from "../theme/tokens";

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
        <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: tokens.color.background }}>
            {/* Sidebar */}
            <Box
                component="aside"
                sx={{
                    width: 240,
                    flexShrink: 0,
                    backgroundColor: tokens.color.card,
                    borderRight: `1px solid ${tokens.color.border}`,
                    display: "flex",
                    flexDirection: "column"
                }}
            >
                <Box sx={{ px: 3, py: 2, borderBottom: `1px solid ${tokens.color.border}` }}>
                    <Box
                        component="img"
                        src={`${import.meta.env.BASE_URL}img/LOGOFINAL.webp`}
                        alt="Logo IOC"
                        sx={{ width: 160, height: "auto", mx: "auto" }}
                    />
                    {/* <Typography sx={{ fontWeight: tokens.font.weight.bold, color: tokens.color.foreground }}>
                        {msgStr("accountManagementTitle")}
                    </Typography> */}
                </Box>
                <List sx={{ p: 1.5, flex: 1 }}>
                    {navItems
                        .filter(item => item.show)
                        .map(item => {
                            const isActive = item.id === active;
                            return (
                                <ListItemButton
                                    key={item.id}
                                    component="a"
                                    href={item.href}
                                    selected={isActive}
                                    sx={{
                                        borderRadius: tokens.radius.md,
                                        mb: 0.5,
                                        color: isActive ? tokens.color.primaryForeground : tokens.color.foreground,
                                        backgroundColor: isActive ? tokens.color.primary : "transparent",
                                        "&:hover": {
                                            backgroundColor: isActive ? tokens.color.primaryHover : tokens.color.muted
                                        },
                                        "&.Mui-selected": {
                                            backgroundColor: tokens.color.primary,
                                            "&:hover": { backgroundColor: tokens.color.primaryHover }
                                        }
                                    }}
                                >
                                    <ListItemText primaryTypographyProps={{ fontSize: tokens.font.size.sm }}>
                                        {item.label}
                                    </ListItemText>
                                </ListItemButton>
                            );
                        })}
                </List>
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
                        backgroundColor: tokens.color.card,
                        borderBottom: `1px solid ${tokens.color.border}`
                    }}
                >
                    {/* <Typography sx={{ fontWeight: tokens.font.weight.semibold, color: tokens.color.foreground }}>
                        {navItems.find(item => item.id === active)?.label}
                    </Typography> */}
                    <Typography  variant="h6" sx={{ fontWeight: tokens.font.weight.semibold, color: tokens.color.foreground }}>
                        Integral Operation Center    
                    </Typography>
                    {/* <Link href={url.getLogoutUrl()} underline="hover" sx={{ color: tokens.color.foreground }}>
                        {msg("doSignOut")}
                    </Link> */}
                    
                </Box>

                {/* Content */}
                <Box component="main" sx={{ flex: 1, p: 4 }}>
                    <Box sx={{ maxWidth: 720, mx: "auto", display: "flex", flexDirection: "column", gap: 2.5 }}>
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
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
