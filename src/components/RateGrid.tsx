import { Episode } from "@/types";
import { Rating } from "./Rating";

type Props = {
  episodes: Episode[];
};

const NO_SEASON = -1;

function normalizeEpisodes(episodes: Episode[]) {
  const seasonOf = (e: Episode) => e.seasonNumber || NO_SEASON;

  const zeroBased = new Set<number>();
  for (const e of episodes) {
    if (e.episodeNumber === 0) zeroBased.add(seasonOf(e));
  }

  const position: Record<number, number> = {};

    console.log(position);


  return episodes.map((e) => {
    const season = seasonOf(e);
    position[season] = (position[season] ?? 0) + 1;


    const episodeNumber =
      e.episodeNumber === null
        ? position[season]
        : e.episodeNumber + (zeroBased.has(season) ? 1 : 0);

    return { ...e, season, episodeNumber };
  });
}

export const RateGrid = ({ episodes }: Props) => {
  const episodesBySeason = normalizeEpisodes(episodes)
    .filter((e) => e.numVotes)
    .reduce<Record<number, ReturnType<typeof normalizeEpisodes>>>((acc, e) => {
      (acc[e.season] ??= []).push(e);
      return acc;
    }, {});

  const seasonEntries = Object.entries(episodesBySeason);
  const seasons = seasonEntries.map(([season]) => season);

  if (seasons.length === 0) return null;

  const maxEpisodeNumber = Math.max(
    ...seasonEntries.flatMap(([, list]) => list.map((e) => e.episodeNumber))
  );

  return (
    <div className="">
      <ul className="flex gap-4 justify-center flex-wrap text-sm">
        <li className="flex items-center gap-1 before:bg-[#1e623d] before:h-4 before:w-4 before:block before:rounded-full">
          Awesome
        </li>

        <li className="flex items-center gap-1 before:bg-[#27ad60] before:h-4 before:w-4 before:block before:rounded-full">
          Great
        </li>

        <li className="flex items-center gap-1 before:bg-[#edc928] before:h-4 before:w-4 before:block before:rounded-full">
          Good
        </li>

        <li className="flex items-center gap-1 before:bg-[#df990d] before:h-4 before:w-4 before:block before:rounded-full">
          Regular
        </li>

        <li className="flex items-center gap-1 before:bg-[#e04739] before:h-4 before:w-4 before:block before:rounded-full">
          Bad
        </li>

        <li className="flex items-center gap-1 before:bg-[#543965] before:h-4 before:w-4 before:block before:rounded-full">
          Garbage
        </li>
      </ul>

      <div
        className="mt-8 max-h-175 m-auto relative overflow-auto"
        style={{
          maxWidth: (seasons.length + 1) > 25 ? "100%" : `${(seasons.length + 1) * 40 + (seasons.length + 2) * 12}px`,
        }}
      >
        <div
          className="grid pb-2 gap-2 w-fit"
          style={{
            gridTemplateColumns: `minmax(40px, 40px) repeat(${seasons.length}, 40px)`,
            gridTemplateRows: `repeat(${maxEpisodeNumber + 1}, 40px)`,
          }}
        >
          <div
            className="sticky top-0 left-0 z-20 font-semibold bg-surface text-center flex items-center justify-center"
            style={{ gridColumn: 1, gridRow: 1 }}
          ></div>

          {seasons.map((season, index) => (
            <div
              key={season}
              className="sticky top-0 z-10 -mr-2 -ml-2 bg-surface font-semibold text-center flex items-center justify-center"
              style={{
                gridColumn: index + 2,
                gridRow: 1,
              }}
            >
              {season === String(NO_SEASON) ? "No S" : `S${season}`}
            </div>
          ))}

          {Array.from({ length: maxEpisodeNumber }).map((_, index) => (
            <div
              key={index}
              className="sticky z-10 left-0 -mt-2 -mb-2 bg-surface font-semibold text-center flex items-center justify-center"
              style={{ gridColumn: 1, gridRow: index + 2 }}
            >
              E{index + 1}
            </div>
          ))}

          {seasonEntries.flatMap(([, seasonEpisodes], seasonIndex) =>
            seasonEpisodes.map((episode) => (
              <div
                key={episode.id}
                className="flex items-center rounded-md justify-center"
                style={{
                  gridColumn: seasonIndex + 2,
                  gridRow: episode.episodeNumber + 1,
                }}
              >
                <Rating rating={episode.averageRating} />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};