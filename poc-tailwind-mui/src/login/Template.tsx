import { useEffect } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { Box, Alert } from "@mui/material";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { getRealmLogoFileName } from "./realmBranding";
import { PageHeading } from "../components/PageHeading";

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
        <div className="h-screen flex justify-center overflow-hidden">
            {/* Background photo + dark overlay — hidden on small screens */}
            <div
                className="hidden md:block relative h-full md:w-2/3 shrink-0 bg-cover bg-left"
                style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/Fondo-BIT.jpg)` }}
            >
                <div className="absolute inset-0 bg-black/50" />
            </div>

            <div className="w-full md:w-1/3 shrink-0 h-full overflow-y-auto flex flex-col justify-center bg-card px-6 sm:px-12 py-12">
                <div className="flex justify-center items-center w-70 h-16 mx-auto mb-4">
                    <img
                        src={`${import.meta.env.BASE_URL}img/${getRealmLogoFileName(realm.name)}`}
                        alt="Logo"
                        className="max-w-full max-h-full w-auto h-auto object-contain"
                    />
                </div>

                <div className="flex flex-col gap-5">
                    <PageHeading
                        variant="h4"
                        title={
                            <>
                                Welcome to{" "}
                                <Box
                                    component="span"
                                    sx={{ fontWeight: "inherit" }}
                                    dangerouslySetInnerHTML={{
                                        __html: kcSanitize(realm.displayNameHtml || realm.name)
                                    }}
                                />
                            </>
                        }
                        description={headerNode || undefined}
                    />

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
