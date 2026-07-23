import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { Box, Typography, Alert } from "@mui/material";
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
        <div className="h-screen flex overflow-hidden">
            {/* Background photo + dark overlay — hidden on small screens */}
            <div
                className="hidden md:block relative h-full md:w-3/5 shrink-0 bg-cover bg-left"
                style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/Fondo-BIT.jpg)` }}
            >
                <div className="absolute inset-0 bg-black/50" />
            </div>

            <div className="w-full md:w-2/5 shrink-0 h-full overflow-y-auto flex flex-col justify-[safe_center] bg-card px-6 sm:px-12 py-12">
                <div className="flex justify-center mb-4">
                    <img
                        src={`${import.meta.env.BASE_URL}img/${getRealmLogoFileName(realm.name)}`}
                        alt="Logo"
                        className="w-70 h-auto mx-auto"
                    />
                </div>

                <div className="flex flex-col gap-5">
                    <div>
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
                    </div>

                    {displayMessage && message !== undefined && (
                        <Alert severity={message.type}>
                            <span dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
                        </Alert>
                    )}

                    {children}

                    {socialProvidersNode}

                    {displayInfo && infoNode}
                </div>
            </div>
        </div>
    );
}
