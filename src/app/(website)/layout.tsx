import type { ReactNode } from "react";
import { PublicFooter } from "@/components/layout/public-footer";
import { PublicNav } from "@/components/layout/public-nav";
import { MotionProvider } from "@/components/motion/reveal";
import { InitialSplashLoader } from "@/components/ui/brand-loader";
import { MaintenanceView } from "@/components/ui/maintenance-view";
import { getMaintenanceStatus } from "@/features/public-content/queries";
import { getServerEnvironment } from "@/lib/env";

export default async function PublicLayout({ children }: { children: ReactNode }) {
  const maintenance = await getMaintenanceStatus();
  if (maintenance.enabled) {
    return <MaintenanceView message={maintenance.message} eta={maintenance.eta} />;
  }

  const baseUrl = getServerEnvironment().appUrl.toString().replace(/\/$/, "");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "InnoDareDevil",
        url: baseUrl,
        slogan: "Dare to Innovate. Build Beyond.",
        sameAs: [
          "https://www.indichat.info/organization",
          "https://www.indichat.info/",
          "https://server-heartbeat.innodaredevil.com/",
          "https://git-sql.innodaredevil.com/",
        ],
      },
      {
        "@type": "WebSite",
        name: "InnoDareDevil",
        url: baseUrl,
      },
      {
        "@type": "SoftwareApplication",
        name: "IndiChat for Organization",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://www.indichat.info/organization",
      },
      {
        "@type": "SoftwareApplication",
        name: "IndiChat",
        applicationCategory: "CommunicationApplication",
        operatingSystem: "Windows, macOS, Linux, Android, Web",
        url: "https://www.indichat.info/",
      },
      {
        "@type": "SoftwareApplication",
        name: "ServerHeartbeat",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Linux, Docker, Web",
        url: "https://server-heartbeat.innodaredevil.com/",
      },
      {
        "@type": "SoftwareApplication",
        name: "GitSQL",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Cross-platform",
        url: "https://git-sql.innodaredevil.com/",
      },
    ],
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <InitialSplashLoader />
      <PublicNav />
      <div id="main-content" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        {children}
      </div>
      <PublicFooter />
    </MotionProvider>
  );
}
