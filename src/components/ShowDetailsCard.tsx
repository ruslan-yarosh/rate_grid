
import { RatingStar } from "./RatingStar";
import { getCountryName } from "@/utils/helpers";
import { DetailsListItem } from "./DetailsListItem";
import { RateGrid } from "./RateGrid";
import { CardsImage } from "./CardsImage";
import { getShowDetails } from "@/utils/fetch";
import { cacheLife } from "next/cache";


type Props = {
  params: Promise<{ id: string }>;
}

export const ShowDetailsCard = async ({ params }: Props) => {
  "use cache";
  cacheLife('days');
  const { id } = await params;
  const {
    primaryImage,
    primaryTitle,
    averageRating,
    contentRating,
    description,
    genres,
    startYear,
    endYear,
    countriesOfOrigin,
    cast,
    episodes,
  } = await getShowDetails(id);


  return (
    <div className="flex flex-col gap-4 bg-surface p-5 lg:p-10 rounded-lg shadow-(--shadow-custom)">
      <div className="flex flex-col items-center gap-8 md:flex-row md:gap-6 lg:gap-8">
        <div className="flex flex-col justify-center items-center gap-8 w-full 2xs:w-3/5 sm:w-2/4 xl:w-1/3">
          <CardsImage
            className="w-full h-full rounded object-cover"
            src={primaryImage}
            alt={primaryTitle}
            width={300}
            height={350}
            loading="eager"
          />
        </div>

        <div className="w-full flex flex-col gap-4">
          <div className="flex justify-center sm:justify-between items-center flex-wrap md:flex-nowrap gap-2">
            <h1 className="text-2xl text-center text-pretty md:text-left md:text-4xl">
              {primaryTitle}
            </h1>

            <div className="flex md:basis-1/2 gap-4 justify-end">
              {averageRating && (
                <RatingStar showRating={averageRating} />
              )}

              {contentRating && (
                <span className="py-1 px-2 text-xs md:text-base border border-secondaryText">
                  {contentRating}
                </span>
              )}
            </div>
          </div>

          <p className="lg:text-lg">{description}</p>

          <ul className="flex flex-col gap-2">
            <DetailsListItem label="Genres">
              {genres.map((genre) => genre).join(", ")}
            </DetailsListItem>

            <DetailsListItem label="Year">
              {startYear === endYear
                ? `${startYear}`
                : `${startYear} - ${endYear || "present"}`}
            </DetailsListItem>

            <DetailsListItem label="Country">
              {countriesOfOrigin.map((country) => getCountryName(country)).join(", ")}
            </DetailsListItem>

            <DetailsListItem label="Cast">
              {cast
                .reduce((names: string[], { characters, fullName }) => {
                  if (characters.length > 0) names.push(fullName);
                  return names;
                }, [])
                .join(", ")}
            </DetailsListItem>
          </ul>
        </div>
      </div>

      <RateGrid episodes={episodes} />
    </div>
  )
}