type PhotoBannerProps = {
  src: string;
  alt: string;
  credit?: string;
  creditHref?: string;
  className?: string;
};

export default function PhotoBanner({ src, alt, className = "" }: PhotoBannerProps) {
  return (
    <figure className={`overflow-hidden rounded-3xl bg-kizere-mint shadow-lg ${className}`}>
      <img src={src} alt={alt} className="h-64 w-full object-cover md:h-80" loading="lazy" />
    </figure>
  );
}
