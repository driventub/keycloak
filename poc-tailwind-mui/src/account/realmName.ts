/**
 * Keycloakify's account theme only exposes `realm.internationalizationEnabled` /
 * `realm.userManagedAccessAllowed` to the account pages (the full realm bean is
 * intentionally stripped out), so the realm name has to be recovered from a URL
 * that is guaranteed to be realm-scoped instead, e.g. ".../realms/<realm-name>/account/...".
 */
export function getRealmNameFromAccountUrl(accountUrl: string): string | undefined {
    const match = accountUrl.match(/\/realms\/([^/]+)\//);
    return match?.[1] ? decodeURIComponent(match[1]) : undefined;
}
