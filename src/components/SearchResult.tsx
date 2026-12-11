import { SearchCard } from "./SearchCard";
import Link from "next/link";
import { fetchSearchData } from "@/utils/fetch";
import { TVSeries } from "@/types";

export const SearchResult = async ({ query }: { query: string }) => {
  const data = await fetchSearchData<TVSeries>(`primaryTitle=${query}`);

  // const data: TVSeries[] = await new Promise((resolve) => {
  //   setTimeout(async () => {
  //     const result = await fetchSearchData<TVSeries>(`primaryTitle=${query}`);
  //     resolve(result);
  //   }, 5000); // Simulating a 2-second delay
  // });

  return (
    <>
      {!!data.length ? (
        <ul className="flex flex-col w-full gap-5 p-4 overflow-y-auto border-2 bg-surface border-border">
          {data.map((result) => (
            <li key={result.id} className="">
              <Link href={`/details/${result.id}`}>
                <SearchCard serial={result} />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col w-full justify-center items-center gap-4 p-4 border-2 bg-surface border-border">
          <p className="font-bold text-2xl">
            No results found!
          </p>

          <p className="text-xl text-center">
            Try checking the spelling or searching for a different title.
          </p>

          <div className="flex flex-col justify-center items-center text-sm">
            <p>
              <span className="font-bold">Note:</span> Only TV Series are supported.
            </p>

            <p className="text-center">
              Films and TV Mini-Series won’t show up in search results.
            </p>
          </div>
        </div>
      )}
    </>
  )
}
