type PhotoBannerProps = {
  src: string;
  alt: string;
  credit: string;
  creditHref: string;
  className?: string;
};

export default function PhotoBanner({ src, alt, credit, creditHref, className = "" }: PhotoBannerProps) {
  return (
    <figure className={`overflow-hidden rounded-3xl bg-kizere-mint shadow-lg ${className}`}>
      <img src={src} alt={alt} className="h-64 w-full object-cover md:h-80" loading="lazy" />
      <figcaption className="bg-white px-4 py-2 text-xs text-gray-500">
        Ifoto: {credit} · <a href={creditHref} target="_blank" rel="noopener noreferrer" className="font-semibold text-kizere-green underline">Reba inkomoko</a>
      </figcaption>
    </figure>
  );
}
