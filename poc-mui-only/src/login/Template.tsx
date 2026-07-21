import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { Box, Stack, Typography, Alert } from "@mui/material";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { tokens } from "../theme/tokens";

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
        <Box sx={{ minHeight: "100vh", display: "flex" }}>
            {/* Background photo + dark overlay — hidden on small screens */}
            <Box
                sx={{
                    display: { xs: "none", md: "block" },
                    position: "relative",
                    width: { md: "60%" },
                    flexShrink: 0,
                    backgroundImage: `url(${import.meta.env.BASE_URL}img/Fondo-BIT.jpg)`,
                    backgroundSize: "cover",
                    backgroundPosition: "left center"
                }}
            >
                <Box sx={{ position: "absolute", inset: 0, backgroundColor: "rgba(15, 20, 5, 0.55)" }} />
            </Box>

            {/* Login panel — full height, docked to the right */}
            <Box
                sx={{
                    width: { xs: "100%", md: "40%" },
                    flexShrink: 0,
                    minHeight: "100vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    backgroundColor: tokens.color.card,
                    px: { xs: 3, sm: 6 },
                    py: 6
                }}
            >
                <Stack spacing={2.5}>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            mb: 4
                        }}
                    >
                        <Box
                            component="img"
                            src={`${import.meta.env.BASE_URL}img/logo-ioc-sin-fondo.png`}
                            alt="Logo"
                            sx={{ width: 280, height: "auto"}}

                        />
                    </Box>
                    {/* <Typography
                        variant="h5"
                        sx={{ fontWeight: tokens.font.weight.bold, color: tokens.color.foreground, mb: 1 }}
                        dangerouslySetInnerHTML={{
                            __html: kcSanitize(realm.displayNameHtml || realm.name)
                        }}
                    /> */}

                    {headerNode && (
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: tokens.font.weight.semibold, color: tokens.color.foreground }}
                        >
                            {headerNode}
                        </Typography>
                    )}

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
