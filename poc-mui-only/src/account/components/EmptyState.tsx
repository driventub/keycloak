import type { ReactNode } from "react";
import { Box, Typography } from "@mui/material";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";

export function EmptyState(props: { message: ReactNode }) {
    const { message } = props;

    return (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1, py: 6, color: "text.secondary" }}>
            <InboxOutlinedIcon sx={{ fontSize: 40, opacity: 0.5 }} />
            <Typography variant="body2">{message}</Typography>
        </Box>
    );
}
