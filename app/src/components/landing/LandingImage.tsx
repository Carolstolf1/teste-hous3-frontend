import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/cn";

type LandingImageProps = ImageProps & {
  wrapperClassName?: string;
};

export function LandingImage({
  wrapperClassName,
  className,
  alt,
  ...props
}: LandingImageProps) {
  return (
    <div className={cn("relative overflow-hidden", wrapperClassName)}>
      <Image alt={alt} className={cn("object-cover", className)} {...props} />
    </div>
  );
}
