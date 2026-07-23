import type { PageProps } from "keycloakify/account/pages/PageProps";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { Box, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { PageHeader } from "../components/PageHeader";
import { EmptyState } from "../components/EmptyState";

export default function Log(props: PageProps<Extract<KcContext, { pageId: "log.ftl" }>, I18n>) {
    const { kcContext, i18n, doUseDefaultCss, Template, classes } = props;

    const { log } = kcContext;

    const { msg } = i18n;

    return (
        <Template kcContext={kcContext} i18n={i18n} doUseDefaultCss={doUseDefaultCss} classes={classes} active="log">
            <PageHeader title={msg("accountLogHtmlTitle")} />

            {log.events.length === 0 ? (
                <EmptyState message={msg("log")} />
            ) : (
                <TableContainer>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>{msg("date")}</TableCell>
                                <TableCell>{msg("event")}</TableCell>
                                <TableCell>{msg("ip")}</TableCell>
                                <TableCell>{msg("client")}</TableCell>
                                <TableCell>{msg("details")}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {log.events.map((event, index) => (
                                <TableRow key={index}>
                                    <TableCell>{event.date ? new Date(event.date).toLocaleString() : ""}</TableCell>
                                    <TableCell>{event.event}</TableCell>
                                    <TableCell>{event.ipAddress}</TableCell>
                                    <TableCell>{event.client || ""}</TableCell>
                                    <TableCell>
                                        <Stack spacing={0.25}>
                                            {event.details.map((detail, detailIndex) => (
                                                <Box key={detailIndex} component="span">
                                                    {`${detail.key} = ${detail.value}`}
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
        </Template>
    );
}
