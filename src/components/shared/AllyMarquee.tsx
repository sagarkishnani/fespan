import { mediaUrl } from "../../utils/mediaUrl";

function AllyTile({ ally }: { ally: any }) {
  const content = ally.logo ? (
    <img src={mediaUrl(ally.logo)} alt={ally.name || ""} loading="lazy" className="max-h-12 max-w-[120px] object-contain md:max-h-16 md:max-w-[180px]" />
  ) : (
    <span className="px-3 text-center">{ally.name}</span>
  );
  const className = `flex h-20 w-40 shrink-0 items-center justify-center rounded-xl bg-surface md:h-[120px] md:w-[260px] md:rounded-[20px] text-body-sm tracking-[0.06em] text-content-muted ${
    ally.logo ? "border border-line" : "border-[1.5px] border-dashed border-line-strong"
  }`;
  return ally.url ? (
    <a href={ally.url} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>
  ) : (
    <div className={className}>{content}</div>
  );
}

export default function AllyMarquee({ items }: { items: any[] }) {
  if (items.length === 0) return null;
  return (
    <div data-reveal className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee gap-3 md:gap-6 hover:[animation-play-state:paused]">
        {[...items, ...items].map((ally: any, i: number) => (
          <AllyTile key={i} ally={ally} />
        ))}
      </div>
    </div>
  );
}
