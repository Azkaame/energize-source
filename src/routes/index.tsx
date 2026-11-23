import { createFileRoute } from "@tanstack/react-router";
import {
  CtaBand,
  DashboardHero,
  InfoRail,
  InitialStanceSection,
  IssueContextSection,
  LiteracyStrip,
  PosttestBand,
  PretestBand,
} from "@/components/energize/dashboard";

import { Skeleton } from "@/components/ui/skeleton";
import { useProgress } from "@/hooks/use-progress";

const title = "ENERGIZE — E-Modul Pembelajaran IPA Topik Energi Kelas VIII";
const description =
  "E-modul interaktif IPA Fase D tentang energi, kendaraan listrik, dan hilirisasi nikel dengan model Problem Based Learning dan pendekatan Socio-Scientific Issues.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const progress = useProgress();

  if (!progress.hydrated) {
    return (
      <div className="space-y-6" aria-hidden="true">
        <Skeleton className="h-72 w-full rounded-2xl" />
        <Skeleton className="h-40 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="grid gap-6 2xl:grid-cols-[minmax(0,1fr)_20rem] 2xl:items-start">
      <div className="min-w-0 space-y-6">
        <DashboardHero />
        <IssueContextSection />
        <InitialStanceSection />
        <PretestBand />
        <PosttestBand />
        <LiteracyStrip />

        <CtaBand />
      </div>
      <InfoRail />
    </div>
  );
}
