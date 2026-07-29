import { useState, type ReactNode } from "react";
import { IconButton, Avatar, Menu, MenuItem, ListItemIcon, ListItemText, Typography, Divider, Box } from "@mui/material";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { tokens } from "../theme/tokens";

export type NavbarMenuItem = { id: string; label: ReactNode; href: string; icon: ReactNode };

/**
 * Sticky top bar: page title, dark mode toggle, user menu. Pure/dumb like Sidebar — the caller
 * owns dark-mode state and which menu items to show.
 */
export function Navbar(props: {
    title: ReactNode;
    darkMode: boolean;
    onToggleDarkMode: () => void;
    displayName: string;
    initials: string;
    email?: string;
    menuItems: NavbarMenuItem[];
    logoutHref: string;
    logoutLabel: ReactNode;
}) {
    const { title, darkMode, onToggleDarkMode, displayName, initials, email, menuItems, logoutHref, logoutLabel } = props;
    const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

    return (
        <header className="sticky top-0 z-40 h-14 px-6 flex items-center justify-between bg-card border-b border-border">
            <Typography variant="h6">{title}</Typography>

            <div className="flex items-center gap-2">
                <IconButton onClick={onToggleDarkMode} aria-label="Toggle dark mode">
                    {darkMode ? <LightModeOutlinedIcon /> : <DarkModeOutlinedIcon />}
                </IconButton>

                <IconButton onClick={event => setUserMenuAnchor(event.currentTarget)} aria-label="User menu">
                    <Avatar sx={{ width: 32, height: 32, bgcolor: tokens.color.primary, fontSize: 14 }}>{initials}</Avatar>
                </IconButton>

                <Menu anchorEl={userMenuAnchor} open={!!userMenuAnchor} onClose={() => setUserMenuAnchor(null)}>
                    <Box sx={{ px: 2, py: 1, minWidth: 220 }}>
                        <Typography variant="body2" sx={{ fontWeight: tokens.font.weight.semibold }}>
                            {displayName}
                        </Typography>
                        {email && (
                            <Typography variant="caption" color="text.secondary">
                                {email}
                            </Typography>
                        )}
                    </Box>

                    <Divider />

                    {menuItems.map(item => (
                        <MenuItem key={item.id} component="a" href={item.href} onClick={() => setUserMenuAnchor(null)}>
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText>{item.label}</ListItemText>
                        </MenuItem>
                    ))}

                    <Divider />

                    <MenuItem component="a" href={logoutHref}>
                        <ListItemIcon>
                            <LogoutOutlinedIcon fontSize="small" />
                        </ListItemIcon>
                        <ListItemText>{logoutLabel}</ListItemText>
                    </MenuItem>
                </Menu>
            </div>
        </header>
    );
}
