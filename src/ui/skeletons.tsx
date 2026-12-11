import Image from "next/image";
import imgPlaceholder from "../../public/empty_img.svg";
import imgPlaceholder_dark from "../../public/empty_img_dark.svg";


export const SearchCardSkeleton = () => {
  return (
    <div className="flex justify-between items-center px-4 py-3 min-h-40 shadow-(--shadow-custom) border border-border rounded-xl animate-pulse">
      <div className="w-19 h-32 relative xs:w-25 xs:h-38 md:w-19 md:h-31 lg:w-25 lg:h-38">
        <Image
          className="w-full h-full rounded object-contain dark:hidden"
          src={imgPlaceholder}
          alt={"Image is loading"}
          width={100}
          height={150}
        />

        <Image
          className="w-full h-full rounded object-contain hidden dark:block"
          src={imgPlaceholder_dark}
          alt={"Image is loading"}
          width={100}
          height={150}
        />
      </div>

      <div className="w-28 lg:w-52 flex flex-col gap-2 text-pretty lg:gap-4 items-center">
        <div className="w-full h-11 flex flex-col justify-between">
          <div className="w-full h-5 rounded-xl bg-border"></div>
          <div className="w-full h-5 rounded-xl bg-border"></div>
        </div>
        <div className="w-19 h-5 rounded-xl bg-border"></div>
      </div>

      <div
        className="flex justify-center items-center w-9 h-5 rounded-lg bg-border"
      >
      </div>
    </div>
  );
}

export const SearchResultSkeleton = () => {
  return (
    <ul className="flex w-full overflow-hidden flex-col gap-5 p-4 bg-surface border-2 border-border rounded-xl">
      <li>
        <SearchCardSkeleton />
      </li>

      <li>
        <SearchCardSkeleton />
      </li>

      <li>
        <SearchCardSkeleton />
      </li>
    </ul>
  );
}

export const VerticalCardSkeleton = () => {
  return (
    <div className="h-full w-[185px] flex flex-col items-center">
      <Image
        className="rounded-lg h-[250] lg:h-70 w-full"
        src={imgPlaceholder}
        alt={"Image is loading"}
        width={185}
        height={250}
      />

      <div className="flex flex-col gap-4 p-3 lg:p-4 w-full">
        <h3 className="min-h-[54px] line-clamp-2 font-semibold text-lg bg-border rounded-xl"></h3>
        <span className="text-gray-500 text-sm lg:text-base bg-border rounded-xl"></span>

        <div
          className="flex justify-center items-center w-9 h-5 rounded-lg bg-border"
        >
        </div>
      </div>
    </div>
  )
}

// export const TopTVShowsSkeleton = () => {
//   return (
//     <div className="flex flex-col gap-5 w-full md:w-6/12">
//       <h2 className="text-xl font-bold text-pretty">Top TV Shows</h2>

//       <div className="w-[100px]">
//         <div className="flex gap-[15px] w-full overflow-hidden">
//           <VerticalCardSkeleton />
//           <VerticalCardSkeleton />
//           <VerticalCardSkeleton />
//           <VerticalCardSkeleton />
//           <VerticalCardSkeleton />
//           <VerticalCardSkeleton />
//         </div>
//       </div>
//     </div>
//   )
// }

export const ShowsSliderSkeleton = () => {
  return (
    <div className="relative">
      <div className="h-5 w-1/4 mb-2.5 border-2 bg-border border-border rounded-xl animate-pulse" />

      <div className="flex w-full h-101 gap-4 overflow-x-hidden border-2 rounded-xl border-border bg-surface animate-pulse" />
    </div>
  );
};

export const ShowDetailsCardSkeleton = () => {
  return (
    <div
      className="flex flex-col gap-4 bg-surface p-5 lg:p-10 rounded-lg shadow-(--shadow-custom) animate-pulse"
      aria-label="Loading show details"
    >
      <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-6 lg:gap-8">
        <Image
          className="w-full h-75px rounded md:w-1/4 dark:hidden"
          src={imgPlaceholder}
          alt={"Image is loading"}
          width={185}
          height={250}
        />

        <Image
          className="w-full h-75px rounded md:w-1/4 hidden dark:block"
          src={imgPlaceholder_dark}
          alt={"Image is loading"}
          width={185}
          height={250}
        />
        {/* <div className="w-full h-[350px] rounded bg-border md:w-1/4" /> */}

        <div className="w-full flex flex-col gap-4">
          <div className="flex justify-between items-center gap-4">
            <div className="flex flex-col gap-3 w-full">
              <div className="h-8 lg:h-11 w-3/4 rounded bg-border" />
              <div className="h-5 w-16 rounded bg-border" />
            </div>
            <div className="h-8 w-12 rounded bg-border" />
          </div>

          <div className="flex flex-col gap-2">
            <div className="h-4 w-full rounded bg-border" />
            <div className="h-4 w-11/12 rounded bg-border" />
            <div className="h-4 w-2/3 rounded bg-border" />
          </div>

          <ul className="flex flex-col gap-3">
            <li className="h-4 w-4/5 rounded bg-border" />
            <li className="h-4 w-3/5 rounded bg-border" />
            <li className="h-4 w-2/3 rounded bg-border" />
            <li className="h-4 w-full rounded bg-border" />
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-center gap-4">
          <div className="h-4 w-16 rounded bg-border" />
          <div className="h-4 w-16 rounded bg-border" />
          <div className="h-4 w-16 rounded bg-border" />
          <div className="h-4 w-16 rounded bg-border" />
        </div>
        <div className="h-48 w-full rounded bg-border" />
      </div>
    </div>
  );
};

export const SearchBarSkeleton = () => {
  return (
    <div className="relative w-full h-[50px] animate-pulse">
      <div
        className="flex items-center justify-between bg-surface border-2 border-border rounded-xl w-full h-full shadow-(--shadow-custom)"
      >
        <div className="h-5 w-2/4 rounded bg-border ml-4" />
        <div
          className="w-6 h-5 rounded-lg mr-4 bg-border"
        />
      </div>
    </div>
  )
}