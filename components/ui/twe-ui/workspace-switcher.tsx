"use client";

import { useEffect, useState } from "react";
import { ChevronsUpDown, Plus } from "lucide-react";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/twe-ui/action-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export interface Workspace {
  id: string;
  name: string;
  plan?: string;
  logoSrc?: string;
}

export interface WorkspaceSwitcherProps {
  workspaces: Workspace[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  onCreate?: () => void;
  createLabel?: string;
  label?: string;
  shortcuts?: boolean;
  className?: string;
}

function WorkspaceLogo({ workspace, size = "md" }: { workspace: Workspace; size?: "sm" | "md" }) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden bg-primary font-semibold text-primary-foreground",
        size === "md" ? "size-8 rounded-lg text-sm" : "size-6 rounded-md text-xs",
      )}
    >
      {workspace.logoSrc ? (
        <img src={workspace.logoSrc} alt="" className="size-full object-cover" />
      ) : (
        workspace.name.charAt(0).toUpperCase()
      )}
    </span>
  );
}

function WorkspaceSwitcher({
  workspaces,
  value,
  defaultValue,
  onValueChange,
  onCreate,
  createLabel = "Create workspace",
  label = "Workspaces",
  shortcuts = true,
  className,
}: WorkspaceSwitcherProps) {
  const [innerValue, setInnerValue] = useState(defaultValue ?? workspaces[0]?.id);
  const activeId = value ?? innerValue;
  const active = workspaces.find((workspace) => workspace.id === activeId) ?? workspaces[0];

  const select = (id: string) => {
    if (value === undefined) setInnerValue(id);
    onValueChange?.(id);
  };

  useEffect(() => {
    if (!shortcuts) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      const index = Number(event.key) - 1;
      const workspace = workspaces[index];
      if (!workspace || index > 8) return;
      event.preventDefault();
      if (value === undefined) setInnerValue(workspace.id);
      onValueChange?.(workspace.id);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcuts, workspaces, value, onValueChange]);

  if (!active) return null;

  const items: ActionMenuItem[] = [
    { type: "label", label },
    ...workspaces.map((workspace, index): ActionMenuItem => ({
      label: workspace.name,
      description: workspace.plan,
      media: <WorkspaceLogo workspace={workspace} size="sm" />,
      shortcut: shortcuts && index < 9 ? `⌘${index + 1}` : undefined,
      checked: workspace.id === active.id,
      onSelect: () => select(workspace.id),
    })),
    { type: "separator" },
    {
      label: createLabel,
      media: (
        <span className="grid size-6 shrink-0 place-items-center rounded-md border border-dashed text-muted-foreground">
          <Plus className="size-3.5" />
        </span>
      ),
      onSelect: onCreate,
    },
  ];

  return (
    <SidebarMenu className={className}>
      <SidebarMenuItem>
        <ActionMenu label={label} items={items} align="start" className="min-w-64">
          {(trigger) => (
            <SidebarMenuButton
              {...trigger}
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <WorkspaceLogo workspace={active} />
              <span className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{active.name}</span>
                {active.plan && <span className="truncate text-xs text-muted-foreground">{active.plan}</span>}
              </span>
              <ChevronsUpDown className="ml-auto text-muted-foreground" />
            </SidebarMenuButton>
          )}
        </ActionMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export { WorkspaceLogo, WorkspaceSwitcher };
