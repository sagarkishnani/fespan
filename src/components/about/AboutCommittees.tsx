import { useRef, useState } from "react";
import { useTina, tinaField } from "tinacms/dist/react";
import { tField } from "../../utils/i18n";
import { mediaUrl } from "../../utils/mediaUrl";
import { paragraphs } from "../../utils/format";
import { t } from "../../i18n/ui";
import Carousel from "../shared/Carousel";
import CommitteeModal from "./CommitteeModal";
import { revealDelay, type TinaSectionProps } from "../../lib/tinaProps";

interface CommitteeCardProps {
  committee: any;
  locale: TinaSectionProps["locale"];
  buttonRef: (element: HTMLButtonElement | null) => void;
  onOpen: () => void;
}

function CommitteeCard({ committee, locale, buttonRef, onOpen }: CommitteeCardProps) {
  return (
    <div className="group relative flex h-full flex-col">
      <div className="h-[220px] overflow-hidden rounded-3xl bg-surface-media lg:h-[260px]">
        {committee.image && (
          <img src={mediaUrl(committee.image)} alt={tField(committee, "imageAlt", locale)} loading="lazy" className="block h-full w-full object-cover transition-transform duration-[1200ms] ease-smooth group-hover:scale-105" data-tina-field={tinaField(committee, "image")} />
        )}
      </div>
      <h3 className="mt-5 text-subtitle-sm" data-tina-field={tinaField(committee, "shortTitle")}>
        <button
          ref={buttonRef}
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="text-left transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:text-accent"
        >
          {tField(committee, "shortTitle", locale)}
          <span className="sr-only">: {t("about.committees.open", locale)}</span>
        </button>
      </h3>
      <p className="mt-1.5 text-body-sm text-content-muted" data-tina-field={tinaField(committee, "name")}>{tField(committee, "name", locale)}</p>
    </div>
  );
}

export default function AboutCommittees({ query, variables, data: initialData, locale }: TinaSectionProps) {
  const { data } = useTina({ query, variables, data: initialData });
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const cardButtons = useRef<(HTMLButtonElement | null)[]>([]);
  const committees = data?.about?.committees;
  if (!committees) return <div hidden />;
  const items = (committees.items || []).filter(Boolean);
  const openCommittee = openIndex === null ? null : items[openIndex];

  const closeModal = () => {
    const trigger = openIndex === null ? null : cardButtons.current[openIndex];
    setOpenIndex(null);
    trigger?.focus({ preventScroll: true });
  };

  return (
    <section className="container-xl pb-16 pt-14 md:pb-20 md:pt-20 lg:pb-[130px] lg:pt-[110px]">
      <h2 data-reveal style={revealDelay(100)} className="text-heading-xl" data-tina-field={tinaField(committees, "title")}>
        {tField(committees, "title", locale)}
      </h2>
      <div data-reveal style={revealDelay(150)} className="mb-10 mt-6 flex max-w-[860px] flex-col gap-3.5 md:mb-12 md:gap-[18px]" data-tina-field={tinaField(committees, "intro")}>
        {paragraphs(tField(committees, "intro", locale)).map((paragraph) => (
          <p key={paragraph} className="text-body-md text-content-muted [text-wrap:pretty] md:text-body-lg">{paragraph}</p>
        ))}
      </div>
      <div data-reveal>
        <Carousel label={t("about.committees.carousel", locale)} slideClassName="w-[280px]" gridClassName="lg:grid-cols-4 lg:gap-5">
          {items.map((committee: any, i: number) => (
            <CommitteeCard
              key={i}
              committee={committee}
              locale={locale}
              buttonRef={(element) => {
                cardButtons.current[i] = element;
              }}
              onOpen={() => setOpenIndex(i)}
            />
          ))}
        </Carousel>
      </div>
      {openCommittee && openIndex !== null && (
        <CommitteeModal committee={openCommittee} index={openIndex} locale={locale} onClose={closeModal} />
      )}
    </section>
  );
}
