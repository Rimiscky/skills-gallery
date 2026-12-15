import { cn } from "@/lib/utils"

const VIDEO = /\.(mp4|webm|mov)(\?.*)?$/i

export function PreviewMedia({
  src,
  alt,
  className,
  controls = false,
}: {
  src: string
  alt: string
  className?: string
  controls?: boolean
}) {
  if (VIDEO.test(src)) {
    return (
      <video
        src={src}
        aria-label={alt}
        className={cn("size-full object-cover", className)}
        muted
        loop
        playsInline
        autoPlay={!controls}
        controls={controls}
        preload="metadata"
      />
    )
  }
  // Images de taille libre (public/ ou URL externe) : pas de next/image pour éviter la config des domaines.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" className={cn("size-full object-cover", className)} />
}
