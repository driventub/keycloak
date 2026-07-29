import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { Box, Stack, Typography, Alert } from "@mui/material";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { tokens } from "../theme/tokens";
import { getRealmLogoFileName } from "./realmBranding";

export default function Template(props: TemplateProps<KcContext, I18n>) {
    const {
        displayInfo = false,
        displayMessage = true,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        kcContext,
        i18n,
        doUseDefaultCss,
        children
    } = props;

    const { msgStr } = i18n;
    const { realm, message } = kcContext;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realm.displayName || realm.name);
    }, []);

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss });

    if (!isReadyToRender) {
        return null;
    }

    return (
        <Box sx={{ height: "100vh", display: "flex", justifyContent: "center", overflow: "hidden" }}>
            <Box
                sx={{
                    display: { xs: "none", md: "block" },
                    position: "relative",
                    width: { md: "66.6667%" },
                    height: "100%",
                    flexShrink: 0,
                    backgroundImage: `url(${import.meta.env.BASE_URL}img/Fondo-BIT.jpg)`,
                    backgroundSize: "cover",
                    backgroundPosition: "left center"
                }}
            >
                <Box sx={{ position: "absolute", inset: 0, backgroundColor: "rgba(0, 0, 0, 0.5)" }} />
            </Box>

            <Box
                sx={{
                    width: { xs: "100%", md: "33.3333%" },
                    flexShrink: 0,
                    height: "100%",
                    overflowY: "auto",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    backgroundColor: tokens.color.card,
                    px: { xs: 3, sm: 6 },
                    py: 6
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: 280,
                        height: 64,
                        mx: "auto",
                        mb: 2
                    }}
                >
                    <Box
                        component="img"
                        src={`${import.meta.env.BASE_URL}img/${getRealmLogoFileName(realm.name)}`}
                        alt="Logo"
                        sx={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }}
                    />
                </Box>

                <Stack spacing={2.5}>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: tokens.font.weight.bold, color: tokens.color.foreground }}>
                            Welcome to{" "}
                            <Box
                                component="span"
                                sx={{ fontWeight: tokens.font.weight.bold }}
                                dangerouslySetInnerHTML={{
                                    __html: kcSanitize(realm.displayNameHtml || realm.name)
                                }}
                            />
                        </Typography>
                        {headerNode && (
                            <Typography variant="body1" sx={{ color: tokens.color.mutedForeground, mt: 0.5 }}>
                                {headerNode}
                            </Typography>
                        )}
                    </Box>

                    {displayMessage && message !== undefined && (
                        <Alert severity={message.type}>
                            <span dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
                        </Alert>
                    )}

                    {children}

                    {socialProvidersNode}

                    {displayInfo && infoNode}
                </Stack>
            </Box>
        </Box>
    );
}
