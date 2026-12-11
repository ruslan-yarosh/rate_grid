import { getShowDetails } from "@/utils/fetch";
import { ShowsSlider } from "./ShowsSlider";
import { cacheLife } from "next/cache";

type Props = {
  params: Promise<{ id: string }>;
}

export const MoreLikeThisSection = async ({ params }: Props) => {
  "use cache";
  cacheLife('hours');
  const { id } = await params;
  const { genres } = await getShowDetails(id);

  return <ShowsSlider title="More like this" fetchType="more" genres={genres} currentId={id} />
}