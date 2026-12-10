import Image from "next/image";
import SlantedFrame from "@/components/ui/slanted-frame";
import type { Slant } from "@/components/ui/slanted-frame";

interface SlantedImageProps {
  src: string;
  alt: string;
  sizes: string;
  slant?: Slant;
  preload?: boolean;
  className?: string;
}

/** Fotografia dentro da moldura recortada (ver SlantedFrame). */
const SlantedImage = ({
  src,
  alt,
  sizes,
  slant = "left",
  preload = false,
  className,
}: SlantedImageProps) => (
  <SlantedFrame slant={slant} className={className}>
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className="object-cover"
    />
  </SlantedFrame>
);

export default SlantedImage;
