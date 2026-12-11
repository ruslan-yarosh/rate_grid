import Image from "next/image";
import mainImg from "../../public/main-img.png";
import { SearchResult } from "./SearchResult";

type PageProps = {
  searchParams?: Promise<{
    query?: string;
  }>;
}

export const SearchContent = async ({ searchParams }: { searchParams: PageProps["searchParams"] }) => {
  const params = await searchParams;
  const query = params?.query || "";

  if (query) {
    return (
      <SearchResult query={query} />
    )
  }

  return (
    <Image
      className="rounded-xl w-full h-auto object-cover"
      src={mainImg}
      priority={true}
      width={300}
      height={300}
      loading="eager"
      alt="Discover Your Next Favorite TV Series"
    />
  )
}