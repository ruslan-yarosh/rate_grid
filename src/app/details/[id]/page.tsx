import { fetchFromApi } from "@/utils/fetch";
import Link from "next/link";
import { ShowDetailsCard } from "@/components/ShowDetailsCard";
import { ShowsSlider } from "@/components/ShowsSlider";
import { TVSeriesDetails } from "@/types";
import { BackBtn } from "@/components/BackBtn";
import { Suspense } from "react";
import { MoreLikeThisSection } from "@/components/MoreLikeThisSection";
import { ShowDetailsCardSkeleton, ShowsSliderSkeleton } from "@/ui/skeletons";

export default function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  return (
    <main className="grow py-10">
      <div className="px-4 flex flex-col gap-8 grow lg:container">
        <BackBtn />

        <Suspense fallback={<ShowDetailsCardSkeleton />}>
          <ShowDetailsCard params={params} />
        </Suspense>

        {/* <Suspense fallback={<ShowsSliderSkeleton />}>
          <MoreLikeThisSection params={params} />
        </Suspense> */}
      </div>
    </main>
  );
}