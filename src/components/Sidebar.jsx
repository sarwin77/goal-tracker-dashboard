import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, ListTodo, Layers, Settings } from "lucide-react";
import { useSettings } from "../context/SettingsContext.jsx";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export default function AppSidebar() {
  const location = useLocation();
  const { t } = useSettings();

  const menuItems = [
    { label: t.nav.dashboard, path: "/dashboard", icon: LayoutDashboard },
    { label: t.nav.goals, path: "/goals", icon: ListTodo },
    { label: t.nav.categories, path: "/categories", icon: Layers },
    { label: t.nav.settings, path: "/setting", icon: Settings },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t.nav.dashboard}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton asChild isActive={active} className="mt-2">
                      <Link to={item.path}>
                        <Icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
