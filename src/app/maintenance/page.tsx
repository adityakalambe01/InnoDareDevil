import type { Metadata } from "next";
import { MaintenanceView } from "@/components/ui/maintenance-view";
import { getMaintenanceStatus } from "@/features/public-content/queries";

export const metadata: Metadata = {
  title: "Scheduled Maintenance",
  description: "InnoDareDevil is currently undergoing scheduled maintenance.",
  robots: { index: false, follow: false },
};

export default async function MaintenancePage() {
  const status = await getMaintenanceStatus();

  return (
    <MaintenanceView
      message={status.message}
      eta={status.eta}
      isPreview={!status.enabled}
    />
  );
}
