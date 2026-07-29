import { useEffect, useState } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { useInitialize } from "keycloakify/account/Template.useInitialize";
import type { TemplateProps } from "keycloakify/account/TemplateProps";
import { useColorMode } from "../theme/ColorMode";
import { Paper, Alert } from "@mui/material";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import DevicesOtherOutlinedIcon from "@mui/icons-material/DevicesOtherOutlined";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import HistoryOutlinedIcon from "@mui/icons-material/HistoryOutlined";
import FolderSharedOutlinedIcon from "@mui/icons-material/FolderSharedOutlined";
import type { I18n } from "./i18n";
import type { KcContext } from "./KcContext";
import { tokens } from "../theme/tokens";
import { getRealmNameFromAccountUrl } from "./realmName";
import { Sidebar, type SidebarNavItem } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";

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
    const [collapsed, setCollapsed] = useState(false);

    if (!isReadyToRender) {
        return null;
    }
    
    const toggleDarkMode = () => {
        document.documentElement.classList.toggle("dark", !darkMode);
        toggleColorMode();
    };

    const allNavItems: (SidebarNavItem & { show: boolean })[] = [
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

    const navItems = allNavItems.filter(item => item.show);

    return (
        <div className="flex min-h-screen bg-background">
            <Sidebar
                navItems={navItems}
                activeId={active ?? ""}
                collapsed={collapsed}
                onToggleCollapsed={() => setCollapsed(v => !v)}
                logoSrc={`${import.meta.env.BASE_URL}img/LOGOFINAL.webp`}
                logoAlt="Logo IOC"
            />

            {/* Main column */}
            <div className="flex-1 flex flex-col min-w-0">
                <Navbar
                    title={realmName}
                    darkMode={darkMode}
                    onToggleDarkMode={toggleDarkMode}
                    displayName={displayName}
                    initials={initials}
                    email={account.email}
                    menuItems={navItems}
                    logoutHref={url.getLogoutUrl()}
                    logoutLabel={msg("doSignOut")}
                />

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
