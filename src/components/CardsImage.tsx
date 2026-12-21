"use client";

import Image, { ImageProps, ImageLoaderProps } from "next/image";
import { useState } from "react";
import imgPlaceholder from "../../public/empty_img.svg";
import imgPlaceholderDark from "../../public/empty_img_dark.svg";

interface FallbackImageProps extends Omit<ImageProps, "src"> {
  src: string | null | undefined;
}

const amazonLoader = ({ src, width }: ImageLoaderProps) =>
  src
    .replace(/\._V1_.*(\.jpg)$/i, "$1")
    .replace(/\.jpg$/i, `._V1_UX${width}_.jpg`);

export const CardsImage: React.FC<FallbackImageProps> = ({
  src,
  alt,
  className = "",
  ...props
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null | undefined>(null);

  if (!src || failedSrc === src) {
    return (
      <>
        <Image
          {...props}
          className={`${className} dark:hidden`}
          src={imgPlaceholder}
          alt={alt}
        />
        <Image
          {...props}
          className={`${className} hidden dark:block`}
          src={imgPlaceholderDark}
          alt=""
          aria-hidden
        />
      </>
    );
  }

  const isAmazon = src.includes("m.media-amazon.com");

  return (
    <Image
      {...props}
      className={className}
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      loader={isAmazon ? amazonLoader : undefined}
    />
  );
};