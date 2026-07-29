import type { ReactNode } from "react";
import { Table, TableContainer } from "@mui/material";
import { EmptyState } from "./EmptyState";

export function DataTable(props: {
    isEmpty: boolean;
    emptyMessage: ReactNode;
    head: ReactNode;
    children: ReactNode;
    className?: string;
}) {
    const { isEmpty, emptyMessage, head, children, className } = props;

    if (isEmpty) {
        return <EmptyState message={emptyMessage} />;
    }

    return (
        <TableContainer className={className}>
            <Table size="small">
                {head}
                {children}
            </Table>
        </TableContainer>
    );
}
