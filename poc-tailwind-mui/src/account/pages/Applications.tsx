import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Button, Chip, Link, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { PageHeader } from "../components/PageHeader";
import { EmptyState } from "../../components/EmptyState";

function isArrayWithEmptyObject(variable: unknown): boolean {
    return (
        Array.isArray(variable) &&
        variable.length === 1 &&
        typeof variable[0] === "object" &&
        variable[0] !== null &&
        Object.keys(variable[0]).length === 0
    );
}

export default function Applications(props: PageProps<Extract<KcContext, { pageId: "applications.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const {
        url,
        applications: { applications },
        stateChecker
    } = kcContext;

    const { msg, msgStr, advancedMsg, advancedMsgStr } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} active="applications">
            <PageHeader title={msg("applicationsHtmlTitle")} />

            {applications.length === 0 ? (
                <EmptyState message={msg("applications")} />
            ) : (
                <form action={url.applicationsUrl} method="post">
                    <input type="hidden" name="stateChecker" value={stateChecker} />
                    <input type="hidden" name="referrer" value={stateChecker} />

                    <TableContainer>
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>{msg("application")}</TableCell>
                                    <TableCell>{msg("availableRoles")}</TableCell>
                                    <TableCell>{msg("grantedPermissions")}</TableCell>
                                    <TableCell>{msg("additionalGrants")}</TableCell>
                                    <TableCell align="right">{msg("action")}</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {applications.map(application => {
                                    const realmRoleLabels = !isArrayWithEmptyObject(application.realmRolesAvailable)
                                        ? application.realmRolesAvailable.map(role =>
                                              role.description ? advancedMsgStr(role.description) : advancedMsgStr(role.name)
                                          )
                                        : [];

                                    const resourceRoleLabels = application.resourceRolesAvailable
                                        ? Object.keys(application.resourceRolesAvailable).flatMap(resource =>
                                              application.resourceRolesAvailable[resource].map(clientRole => {
                                                  const roleLabel = clientRole.roleDescription
                                                      ? advancedMsgStr(clientRole.roleDescription)
                                                      : advancedMsgStr(clientRole.roleName);
                                                  const clientLabel = clientRole.clientName
                                                      ? advancedMsgStr(clientRole.clientName)
                                                      : clientRole.clientId;
                                                  return `${roleLabel} ${msgStr("inResource")} ${clientLabel}`;
                                              })
                                          )
                                        : [];

                                    const canRevoke =
                                        (application.client.consentRequired && application.clientScopesGranted.length > 0) ||
                                        application.additionalGrants.length > 0;

                                    return (
                                        <TableRow key={application.client.clientId}>
                                            <TableCell>
                                                {application.effectiveUrl ? (
                                                    <Link href={application.effectiveUrl}>
                                                        {(application.client.name && advancedMsg(application.client.name)) ||
                                                            application.client.clientId}
                                                    </Link>
                                                ) : (
                                                    (application.client.name && advancedMsg(application.client.name)) ||
                                                    application.client.clientId
                                                )}
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex flex-row flex-wrap gap-1">
                                                    {[...realmRoleLabels, ...resourceRoleLabels].map((label, i) => (
                                                        <Chip key={i} label={label} size="small" variant="outlined" />
                                                    ))}
                                                </div>
                                            </TableCell>

                                            <TableCell>
                                                {application.client.consentRequired ? (
                                                    <div className="flex flex-row flex-wrap gap-1">
                                                        {application.clientScopesGranted.map((claim, i) => (
                                                            <Chip
                                                                key={i}
                                                                label={advancedMsg(claim)}
                                                                size="small"
                                                                color="primary"
                                                                variant="outlined"
                                                            />
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                        {msg("fullAccess")}
                                                    </Typography>
                                                )}
                                            </TableCell>

                                            <TableCell>
                                                <div className="flex flex-row flex-wrap gap-1">
                                                    {application.additionalGrants.map((grant, i) => (
                                                        <Chip key={i} label={advancedMsg(grant)} size="small" variant="outlined" />
                                                    ))}
                                                </div>
                                            </TableCell>

                                            <TableCell align="right">
                                                {canRevoke && (
                                                    <Button
                                                        type="submit"
                                                        size="small"
                                                        variant="outlined"
                                                        color="error"
                                                        id={`revoke-${application.client.clientId}`}
                                                        name="clientId"
                                                        value={application.client.id}
                                                    >
                                                        {msg("revoke")}
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </form>
            )}
        </Template>
    );
}
