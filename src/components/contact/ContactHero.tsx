import { useTina, tinaField } from "tinacms/dist/react";
import { tField } from "../../utils/i18n";
import { mediaUrl } from "../../utils/mediaUrl";
import { revealDelay, type TinaSectionProps } from "../../lib/tinaProps";

export default function ContactHero({ query, variables, data: initialData, locale }: TinaSectionProps) {
  const { data } = useTina({ query, variables, data: initialData });
  const hero = data?.contactPage?.hero;
  if (!hero) return <div hidden />;

  return (
    <section className="relative flex min-h-[384px] overflow-hidden bg-surface-warm md:min-h-[480px] lg:min-h-[540px]">
      {hero.image && (
        <img src={mediaUrl(hero.image)} alt="" fetchPriority="high" className="absolute right-0 top-0 h-full w-full object-cover object-[30%_50%] md:w-[58%] md:-scale-x-100 md:object-left" data-tina-field={tinaField(hero, "image")} />
      )}
      <div className="absolute inset-0 bg-hero-contact-scrim-mobile md:bg-hero-contact-scrim" />
      <div className="container-xl relative flex flex-col justify-end pb-7 pt-[88px] md:pb-16 md:pt-[160px] lg:pb-24 lg:pt-[180px]">
        <h1 data-reveal className="text-display-xl text-white md:text-content" data-tina-field={tinaField(hero, "title")}>{tField(hero, "title", locale)}</h1>
        <p data-reveal style={revealDelay(100)} className="mt-3 max-w-[480px] text-body-md text-white/90 md:mt-6 md:text-body-xl md:text-content-muted" data-tina-field={tinaField(hero, "subtitle")}>
          {tField(hero, "subtitle", locale)}
        </p>
      </div>
    </section>
  );
}
