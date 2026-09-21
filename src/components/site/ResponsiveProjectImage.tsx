import type { ImgHTMLAttributes } from "react";
import type { ResponsiveProjectImage as ProjectImage } from "@/lib/premiumImages";

export function ResponsiveProjectImage({
  image,
  sizes = "(max-width: 768px) 100vw, 1200px",
  className = "",
  loading = "lazy",
  style,
  ...props
}: {
  image: ProjectImage;
  sizes?: string;
} & Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "alt" | "sizes">) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      alt={image.alt}
      loading={loading}
      decoding="async"
      className={className}
      style={{ objectPosition: image.position, ...style }}
      {...props}
    />
  );
}
