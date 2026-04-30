import React from "react";
import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Sidebar from "./Sidebar.jsx";

const Layout = () => {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen w-full bg-background">
        <Sidebar />
        <main className="flex-1 overflow-hidden bg-background flex flex-col">
          <div className="sticky top-0 left-0 right-0 bg-sidebar dark:bg-slate-900 border-b border-sidebar-border dark:border-slate-700 p-3 flex items-center gap-2 z-50">
            <SidebarTrigger className="h-8 w-8 p-0" />
            <h1 className="text-lg font-semibold text-sidebar-foreground dark:text-slate-50">
              Goal Tracker
            </h1>
          </div>
          <div className="flex-1 overflow-auto">
            <div className="container mx-auto p-6">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Layout;
