"use client";

import Image, { ImageProps, ImageLoaderProps } from "next/image";
import imgPlaceholder from "../../public/empty_img.svg";
import { useState } from "react";


interface FallbackImageProps extends Omit<ImageProps, "src"> {
  src: string | null | undefined;
}

const amazonLoader = ({ src, width }: ImageLoaderProps) =>
  src
    .replace(/\._V1_.*(\.jpg)$/i, "$1") // drop any existing size modifiers
    .replace(/\.jpg$/i, `._V1_UX${width}_.jpg`);

export const CardsImage: React.FC<FallbackImageProps> = ({ src, ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const isAmazon =
    typeof src === "string" && src.includes("m.media-amazon.com");

  return (
    <Image
      {...props}
      src={imgSrc ?? imgPlaceholder}
      onError={() => setImgSrc(imgPlaceholder)}
      loader={isAmazon ? amazonLoader : undefined}
    />
  );
}