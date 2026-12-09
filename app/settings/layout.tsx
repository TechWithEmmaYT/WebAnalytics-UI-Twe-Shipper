import { AppShell } from "@/components/app/app-shell";

export default function SettingsRootLayout({ children }: LayoutProps<"/settings">) {
  return <AppShell>{children}</AppShell>;
}
