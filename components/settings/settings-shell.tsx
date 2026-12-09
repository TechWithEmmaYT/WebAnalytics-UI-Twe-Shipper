import type { ReactNode } from "react";

export function SettingsLayout({ children }: { active?: string; children: ReactNode }) {
  return (
    <div className="px-4 py-8 sm:px-8 md:py-10">
      <div className="mx-auto flex max-w-3xl flex-col gap-6">{children}</div>
    </div>
  );
}
