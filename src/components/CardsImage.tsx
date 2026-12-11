"use client";

import Image, { ImageProps } from "next/image";
import imgPlaceholder from "../../public/empty_img.svg";
import { useState } from "react";


interface FallbackImageProps extends Omit<ImageProps, "src"> {
  src: string | null | undefined;
}

export const CardsImage: React.FC<FallbackImageProps> = ({ src, ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      {...props}
      src={imgSrc ?? imgPlaceholder}
      onError={() => setImgSrc(imgPlaceholder)}
    />
  );
}