import { useTina, tinaField } from "tinacms/dist/react";
import { tField } from "../../utils/i18n";
import AllyMarquee from "../shared/AllyMarquee";
import { revealDelay, type TinaSectionProps } from "../../lib/tinaProps";

export default function HomeAllies({ query, variables, data: initialData, locale }: TinaSectionProps) {
  const { data } = useTina({ query, variables, data: initialData });
  const allies = data?.home?.allies;
  const items = (allies?.items || []).filter(Boolean);
  if (!allies || items.length === 0) return <div hidden />;

  return (
    <section className="overflow-hidden pb-16 md:pb-20 lg:pb-[120px]">
      <div className="container-xl">
        <h2 data-reveal className="text-heading-xl" data-tina-field={tinaField(allies, "title")}>{tField(allies, "title", locale)}</h2>
        <p data-reveal style={revealDelay(100)} className="mb-9 mt-3 text-body-lg text-content-muted" data-tina-field={tinaField(allies, "text")}>{tField(allies, "text", locale)}</p>
      </div>
      <AllyMarquee items={items} />
    </section>
  );
}
