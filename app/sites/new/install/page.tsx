import { Suspense } from "react";
import AnalyticsInstallScript from "@/components/analytics-install-script";

export const metadata = { title: "Install script" };

export default function InstallScriptPage() {
  return (
    <Suspense>
      <AnalyticsInstallScript />
    </Suspense>
  );
}
