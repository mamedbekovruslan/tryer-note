import type { ReactNode } from "react";

interface LayoutWrapperProps {
  sidebar: ReactNode;
  children: ReactNode;
}

export function LayoutWrapper({ sidebar, children }: LayoutWrapperProps) {
  return (
    <div className="flex h-full w-full">
      <aside className="w-1/7 shrink-0 overflow-y-auto border-r border-border">
        {sidebar}
      </aside>
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
