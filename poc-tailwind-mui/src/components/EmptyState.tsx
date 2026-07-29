import type { ReactNode } from "react";
import { Typography } from "@mui/material";
import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";

export function EmptyState(props: { message: ReactNode }) {
    const { message } = props;

    return (
        <div className="flex flex-col items-center gap-2 py-12">
            <InboxOutlinedIcon sx={{ fontSize: 40, opacity: 0.5, color: "text.secondary" }} />
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {message}
            </Typography>
        </div>
    );
}
