"use client";
import { useRouter } from "next/navigation";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

export const BackBtn = () => {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 2) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div className="hidden md:block">
      <button className="text-pretty shadow-(--shadow-custom) text-base lg:text-lg flex items-center cursor-pointer bg-surface py-2 px-3 rounded-xl card-state transition-all duration-300" onClick={handleBack}>
        <ArrowBackIosIcon fontSize="small" />
        Back
      </button>
    </div>
  )
}