type PhotoBannerProps = {
  src: string;
  alt: string;
  credit?: string;
  creditHref?: string;
  className?: string;
};

export default function PhotoBanner({ src, alt, credit, creditHref, className = "" }: PhotoBannerProps) {
  return (
    <figure className={`kizere-photo group relative overflow-hidden bg-[#D1F4F2] ${className}`}>
      <img src={src} alt={alt} className="h-64 w-full object-cover sm:h-80 md:h-[26rem]" loading="lazy" />
      {(credit || creditHref) && <figcaption className="absolute bottom-3 right-3 bg-[#264653]/90 px-3 py-1.5 text-[10px] font-semibold text-white">{creditHref ? <a href={creditHref} target="_blank" rel="noreferrer">{credit || "Photo credit"}</a> : credit}</figcaption>}
    </figure>
  );
}
