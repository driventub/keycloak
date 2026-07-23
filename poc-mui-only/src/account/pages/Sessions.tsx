import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Box, Button, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { PageHeader } from "../components/PageHeader";
import { EmptyState } from "../components/EmptyState";

export default function Sessions(props: PageProps<Extract<KcContext, { pageId: "sessions.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { url, stateChecker, sessions } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} active="sessions">
            <PageHeader title={msg("sessionsHtmlTitle")} />

            {sessions.sessions.length === 0 ? (
                <EmptyState message={msg("sessions")} />
            ) : (
                <TableContainer sx={{ mb: 4 }}>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>{msg("ip")}</TableCell>
                                <TableCell>{msg("started")}</TableCell>
                                <TableCell>{msg("lastAccess")}</TableCell>
                                <TableCell>{msg("expires")}</TableCell>
                                <TableCell>{msg("clients")}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {sessions.sessions.map((session, index) => (
                                <TableRow key={index}>
                                    <TableCell>{session.ipAddress}</TableCell>
                                    <TableCell>{session.started}</TableCell>
                                    <TableCell>{session.lastAccess}</TableCell>
                                    <TableCell>{session.expires}</TableCell>
                                    <TableCell>
                                        <Stack spacing={0.25}>
                                            {session.clients.map((client, clientIndex) => (
                                                <Box key={clientIndex} component="span">
                                                    {client}
                                                </Box>
                                            ))}
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <Box component="form" action={url.sessionsUrl} method="post">
                <input type="hidden" name="stateChecker" value={stateChecker} />
                <Button id="logout-all-sessions" type="submit" variant="outlined" color="error">
                    {msg("doLogOutAllSessions")}
                </Button>
            </Box>
        </Template>
    );
}
