import { Episode } from "@/types";
import { Rating } from "./Rating"

type Props = {
  episodes: Episode[],
}

export const RateGrid = ({ episodes }: Props) => {
  const episodesBySeason = episodes.reduce<
    Record<number, typeof episodes>
  >((acc, episode, index) => {
    const seasonNumber = episode.seasonNumber || -1;
    const numVotes = episode.numVotes;

    if (!numVotes) {
      return acc;
    }

    if (!episode.episodeNumber) {
      episode.episodeNumber = index + 1;
    }

    if (!acc[seasonNumber]) {
      acc[seasonNumber] = [];
    }

    acc[seasonNumber].push(episode);
    return acc;
  }, {});

  const seasons = Object.keys(episodesBySeason);
  const maxEpisodesPerSeason = Math.max(
    ...Object.values(episodesBySeason).map((season) => season.length)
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
            gridTemplateRows: `repeat(${maxEpisodesPerSeason + 1}, 40px)`,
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
              {season === "-1" ? "No S" : `S${season}`}
            </div>
          ))}

          {Array.from({ length: maxEpisodesPerSeason }).map((_, index) => (
            <div
              key={index}
              className="sticky z-10 left-0 -mt-2 -mb-2 bg-surface font-semibold text-center flex items-center justify-center"
              style={{ gridColumn: 1, gridRow: index + 2 }}
            >
              E{index + 1}
            </div>
          ))}

          {Object.entries(episodesBySeason).flatMap(
            ([season, seasonEpisodes]) =>
              seasonEpisodes.map((episode) => (
                <div
                  key={episode.id}
                  className="flex items-center rounded-md justify-center"
                  style={{
                    gridColumn: season === "-1" ? seasons.length + 1 : +season + 1,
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
  )
}