import { getSliderShows } from "@/utils/fetch"
import { SwiperComponent } from "./SwiperComponent";
import { cacheLife } from "next/cache";

type Props = {
  title: string,
  fetchType: "top" | "popular" | "more",
  genres?: string[],
  currentId?: string,
}

// utils/helpers.ts
export function resizePoster<T extends string | null | undefined>(url: T, width = 400): T | string {
  if (!url || !url.includes("m.media-amazon.com")) return url;
  // remove any existing modifiers first, then add the width
  return url.replace(/\._V1_.*(\.\w+)$/i, "$1").replace(/(\.\w+)$/i, `._V1_UX${width}_$1`);
}

export const ShowsSlider = async ({ title, fetchType, genres = [], currentId = '' }: Props) => {
  "use cache";
  cacheLife('days');
  const shows = await getSliderShows(fetchType, genres, currentId);

  shows.slice(0, 20).map((el) => ({ ...el, primaryImage: resizePoster(el.primaryImage) }));

  return (
    <div className="min-h-113 lg:min-h-125">
      <h2 className="text-xl">
        {title}
      </h2>

      {shows.length > 0 && (
        <SwiperComponent tvSeries={shows} storageKey={`${fetchType}-slider-${currentId}`} />
      )}
    </div>
  )
}