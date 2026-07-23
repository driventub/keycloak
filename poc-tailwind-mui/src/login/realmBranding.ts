const LOGO_BY_REALM: Record<string, string> = {
    ioc: "logo-ioc-sin-fondo.png",
    bitcost: "logo-bitcost-sinfondo.png"
};

export function getRealmLogoFileName(realmName: string): string {
    return LOGO_BY_REALM[realmName.toLowerCase()] ?? LOGO_BY_REALM.ioc;
}
