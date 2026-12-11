import { FaStar } from "react-icons/fa";


export const RatingStar = ({ showRating }: { showRating: number }) => {
  return (
    <span className="flex gap-1 justify-center items-center text-sm xs:text-base">
      <FaStar fill="#F2B84B" viewBox="0 40 576 512" />
      {showRating}
    </span>
  )
}