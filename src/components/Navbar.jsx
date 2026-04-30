import React from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";

const Navbar = () => {
  return (
    <header className="border-b border-sidebar-border dark:border-slate-700 bg-sidebar dark:bg-slate-900 text-sidebar-foreground dark:text-slate-50 sticky top-0 z-50">
      <div className="flex h-16 items-center gap-4 px-4">
        <SidebarTrigger />
        <div className="flex-1">
          <h1 className="text-xl font-semibold">Goal Tracker</h1>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
