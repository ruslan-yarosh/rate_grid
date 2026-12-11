import { TVSeries } from "@/types";
import { RatingStar } from "./RatingStar";
import { CardsImage } from "./CardsImage";
import { getYearString } from "@/utils/helpers";

type Props = {
  serial: TVSeries,
}

export const SearchCard = ({ serial }: Props) => {
  const {
    primaryImage,
    primaryTitle,
    startYear,
    endYear,
    averageRating,
  } = serial;


  return (
    <div className="flex justify-between items-center px-4 py-3 min-h-40 shadow-(--shadow-custom) border border-border rounded-xl transition-all duration-300 card-state">
      <div className="w-19 h-32 relative xs:w-25 xs:h-38 md:w-19 md:h-31 lg:w-25 lg:h-38">
        <CardsImage
          className="w-full h-full rounded object-cover"
          src={primaryImage}
          alt={primaryTitle}
          width={100}
          height={150}
          loading="lazy"
        />
      </div>

      <div className="w-28 xs:w-36 lg:w-52 flex flex-col gap-2 text-pretty lg:gap-4 items-center">
        <h2 className="min-h-13 line-clamp-2 font-semibold xs:text-lg lg:text-xl text-center">
          {primaryTitle}
        </h2>

        <span className="text-secondary-text text-sm xs:text-base">
          {getYearString(startYear, endYear)}
        </span>
      </div>

      <RatingStar showRating={averageRating} />
    </div>
  )
}