import { SearchBar } from "@/components/SearchBar";
import { ShowsSlider } from "@/components/ShowsSlider";
import { SearchBarSkeleton, SearchResultSkeleton, ShowsSliderSkeleton } from "@/ui/skeletons";
import { Suspense } from "react";
import { SearchContent } from "@/components/SearchContent";

type PageProps = {
  searchParams?: Promise<{
    query?: string;
  }>;
}

export default async function Home(props: PageProps) {
  return (
    <main className="grow py-10">
      <div className="flex flex-col gap-8 grow container">
        <div className="flex flex-col gap-5 md:flex-row md:gap-6 lg:gap-8 relative">
          <div className="flex flex-col justify-center items-center gap-8 md:w-1/2">
            <h1 className="text-3xl text-center text-pretty md:text-left md:text-4xl lg:text-5xl xl:text-6xl">
              Discover Your Next Favorite TV Series
            </h1>

            <p className="text-base text-center text-pretty md:text-left lg:text-lg xl:text-xl">
              Browse through a vast collection of TV shows, explore ratings, and find the perfect series to binge-watch next.
            </p>

            <Suspense fallback={<SearchBarSkeleton />}>
              <SearchBar />
            </Suspense>

          </div>

          <div className="md:w-1/2 flex h-100 lg:h-125 xl:h-150 rounded-3xl overflow-hidden">
            <Suspense fallback={<SearchResultSkeleton />}>
              <SearchContent searchParams={props.searchParams} />
            </Suspense>
          </div>
        </div>

        <Suspense fallback={<ShowsSliderSkeleton />}>
          <ShowsSlider title="Most Popular TV Series" fetchType="popular" />
        </Suspense>

        {/* <Suspense fallback={<ShowsSliderSkeleton />}>
          <ShowsSlider title="Top 200 TV Series" fetchType="top" />
        </Suspense> */}
      </div>
    </main>
  );
}
