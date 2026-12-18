import { useTina, tinaField } from "tinacms/dist/react";
import { tField } from "../../utils/i18n";
import { twoDigitOrdinal } from "../../utils/format";
import { revealDelay, type TinaSectionProps } from "../../lib/tinaProps";

export default function AboutPrinciples({ query, variables, data: initialData, locale }: TinaSectionProps) {
  const { data } = useTina({ query, variables, data: initialData });
  const principles = data?.about?.principles;
  if (!principles) return <div hidden />;
  const items = (principles.items || []).filter(Boolean);

  return (
    <section className="container-xl pt-16 md:pt-20 lg:pt-[130px]">
      <h2 data-reveal style={revealDelay(100)} className="mb-8 text-heading-xl md:mb-12" data-tina-field={tinaField(principles, "title")}>
        {tField(principles, "title", locale)}
      </h2>
      <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 md:gap-y-10 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
        {items.map((item: any, i: number) => (
          <article key={i} data-reveal className="border-t border-line pt-5 md:pt-6">
            <span className="font-mono text-caption-md text-accent">{twoDigitOrdinal(i)}</span>
            <h3 className="mt-3 text-subtitle-sm" data-tina-field={tinaField(item, "title")}>{tField(item, "title", locale)}</h3>
            <p className="mt-2.5 text-body-base leading-relaxed text-content-muted [text-wrap:pretty]" data-tina-field={tinaField(item, "text")}>
              {tField(item, "text", locale)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
