import { getRatingColor } from "@/utils/helpers";

export const Rating = ({ rating }: {rating: number}) => {
  const bgColor = getRatingColor(rating);

  return (
    <div
      className="flex justify-center items-center w-full h-full rounded-md"
      style={{ backgroundColor: bgColor }}
    >
      <span className="text-sm text-[#F4F1EC] text-shadow-lg font-medium">{rating}</span>
    </div>
  )
}