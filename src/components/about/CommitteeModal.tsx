import { useEffect, useId, useRef } from "react";
import { tinaField } from "tinacms/dist/react";
import type { Locale } from "../../i18n/config";
import { t } from "../../i18n/ui";
import { tField } from "../../utils/i18n";
import { paragraphs, twoDigitOrdinal } from "../../utils/format";
import { lockScroll, unlockScroll } from "../../utils/scrollLock";
import useFocusTrap from "../../hooks/useFocusTrap";
import { CloseIcon } from "../shared/icons";

interface Props {
  committee: any;
  index: number;
  locale: Locale;
  onClose: () => void;
}

export default function CommitteeModal({ committee, index, locale, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  useFocusTrap(panelRef, true);

  useEffect(() => {
    lockScroll();
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      unlockScroll();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div data-lenis-prevent className="fixed inset-0 z-[90] flex items-end justify-center md:items-center md:p-6">
      <div className="absolute inset-0 bg-content/40" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[85dvh] w-full max-w-[640px] animate-fade-up overflow-y-auto overscroll-contain rounded-t-3xl bg-surface px-5 pb-8 pt-6 md:rounded-3xl md:p-10"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="font-mono text-caption-md text-accent">{twoDigitOrdinal(index)}</span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t("about.committees.close", locale)}
            className="-mr-1 -mt-1 flex h-control-sm w-control-sm shrink-0 items-center justify-center rounded-full bg-surface-sunken text-content transition-colors hover:bg-surface-mint"
          >
            <CloseIcon />
          </button>
        </div>
        <h2 id={titleId} className="mt-2 text-heading-sm" data-tina-field={tinaField(committee, "name")}>
          {tField(committee, "name", locale)}
        </h2>
        {committee.motto && (
          <p className="mt-4 text-overline uppercase text-accent" data-tina-field={tinaField(committee, "motto")}>
            {tField(committee, "motto", locale)}
          </p>
        )}
        <div className="mt-6 flex flex-col gap-3.5 border-t border-line pt-6" data-tina-field={tinaField(committee, "description")}>
          {paragraphs(tField(committee, "description", locale)).map((paragraph) => (
            <p key={paragraph} className="text-body-base leading-relaxed text-content-muted [text-wrap:pretty]">{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
