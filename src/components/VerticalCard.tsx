import { TVSeries } from "@/types";
import { RatingStar } from "./RatingStar";
import { CardsImage } from "./CardsImage";
import { getYearString } from "@/utils/helpers";

type Props = {
  show: TVSeries,
  index: number,
}

export const VerticalCard = ({ show, index }: Props) => {
  const {
    primaryImage,
    primaryTitle,
    startYear,
    endYear,
    averageRating,
  } = show;

  // console.log(primaryImage)

  return (
    <div className="group flex flex-col items-center">
      <div className="h-67 lg:h-70 max-w-48 w-full relative">
        <CardsImage
          className="rounded-lg object-cover"
          src={primaryImage}
          alt={primaryTitle}
          sizes="(max-width: 450px) 50vw, (max-width: 549px) 40vw, (max-width: 699px) 33vw, (max-width: 849px) 28vw, (max-width: 1023px) 25vw, (max-width: 1279px) 20vw, 213px"
          fill={true}
          loading="lazy"
        />
      </div>

      <div className="flex flex-col gap-4 p-3 lg:p-4 w-full">
        <h3 className="min-h-14 line-clamp-2 font-semibold text-lg lg:group-hover:underline transition duration-300">
          {`${index + 1}. ${primaryTitle}`}
        </h3>
        <span className="text-secondary-text text-sm xs:text-base">
          {getYearString(startYear, endYear)}
        </span>

        <RatingStar showRating={averageRating} />
      </div>
    </div>
  )
}