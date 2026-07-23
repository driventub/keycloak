import type { DeepPartial } from "keycloakify/tools/DeepPartial";
import type { KcContext } from "./KcContext";
import KcPage from "./KcPage";
import { createGetKcContextMock } from "keycloakify/account/KcContext";
import type { KcContextExtension, KcContextExtensionPerPage } from "./KcContext";
import { themeNames, kcEnvDefaults } from "../kc.gen";

const kcContextExtension: KcContextExtension = {
    themeName: themeNames[0],
    properties: {
        ...kcEnvDefaults
    }
};
const kcContextExtensionPerPage: KcContextExtensionPerPage = {};

export const { getKcContextMock } = createGetKcContextMock({
    kcContextExtension,
    kcContextExtensionPerPage,
    overrides: {},
    overridesPerPage: {
        // NOTE: Unlike sessions.ftl/totp.ftl/log.ftl/federatedIdentity.ftl, keycloakify ships no
        // built-in sample data for applications.ftl, so kcContext.applications is undefined unless
        // we provide it here (once, for every story/preview, instead of duplicating it per story).
        "applications.ftl": {
            applications: {
                applications: [
                    {
                        client: {
                            clientId: "account-console",
                            name: "${client_account-console}",
                            consentRequired: false,
                            id: "11111111-1111-1111-1111-111111111111"
                        },
                        realmRolesAvailable: [{ name: "offline_access", description: "${role_offline-access}" }],
                        resourceRolesAvailable: {},
                        additionalGrants: [],
                        clientScopesGranted: []
                    },
                    {
                        client: {
                            clientId: "my-app",
                            name: "My App",
                            consentRequired: true,
                            id: "22222222-2222-2222-2222-222222222222"
                        },
                        effectiveUrl: "#",
                        realmRolesAvailable: [],
                        resourceRolesAvailable: {
                            "my-app": [{ roleName: "viewer", clientName: "My App", clientId: "my-app" }]
                        },
                        additionalGrants: ["Address"],
                        clientScopesGranted: ["email", "profile"]
                    }
                ]
            }
        }
    }
});

export function createKcPageStory<PageId extends KcContext["pageId"]>(params: {
    pageId: PageId;
}) {
    const { pageId } = params;

    function KcPageStory(props: {
        kcContext?: DeepPartial<Extract<KcContext, { pageId: PageId }>>;
    }) {
        const { kcContext: overrides } = props;

        const kcContextMock = getKcContextMock({
            pageId,
            overrides
        });

        return <KcPage kcContext={kcContextMock} />;
    }

    return { KcPageStory };
}
