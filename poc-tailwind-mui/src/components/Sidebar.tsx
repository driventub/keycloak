import type { ReactNode } from "react";
import { IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { tokens } from "../theme/tokens";

export type SidebarNavItem = {
    id: string;
    label: ReactNode;
    labelText: string;
    href: string;
    icon: ReactNode;
};

export function Sidebar(props: {
    navItems: SidebarNavItem[];
    activeId: string;
    collapsed: boolean;
    onToggleCollapsed: () => void;
    logoSrc: string;
    logoAlt?: string;
}) {
    const { navItems, activeId, collapsed, onToggleCollapsed, logoSrc, logoAlt = "Logo" } = props;

    return (
        <aside
            className={`flex flex-col shrink-0 overflow-hidden bg-card border-r border-border transition-[width] duration-200 ${
                collapsed ? "w-18" : "w-60"
            }`}
        >
            <div
                className={`flex items-center border-b border-border ${
                    collapsed ? "justify-center px-2 py-4" : "justify-between px-4 py-4"
                }`}
            >
                {!collapsed && <img src={logoSrc} alt={logoAlt} className="w-35 h-auto" />}
                <IconButton
                    size="small"
                    onClick={onToggleCollapsed}
                    aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                >
                    <ChevronLeftIcon
                        fontSize="small"
                        sx={{
                            transform: collapsed ? "rotate(180deg)" : "none",
                            transition: `transform ${tokens.transition.base}`
                        }}
                    />
                </IconButton>
            </div>
            <nav className="flex-1 p-3 space-y-1">
                {navItems.map(item => {
                    const isActive = item.id === activeId;
                    return (
                        <a
                            key={item.id}
                            href={item.href}
                            title={collapsed ? item.labelText : undefined}
                            className={`flex items-center w-full py-3 text-sm rounded-lg transition-all duration-200 no-underline ${
                                collapsed ? "justify-center px-2" : "gap-3 px-4"
                            } ${isActive ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground hover:bg-muted"}`}
                        >
                            {item.icon}
                            {!collapsed && item.label}
                        </a>
                    );
                })}
            </nav>
        </aside>
    );
}
