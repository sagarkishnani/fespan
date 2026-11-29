import { useTina, tinaField } from "tinacms/dist/react";
import { tField } from "../../utils/i18n";
import type { TinaSectionProps } from "../../lib/tinaProps";

const CHANNEL_ICONS: Record<string, string> = {
  pin: "/images/iconos/ubicacion.svg",
  phone: "/images/iconos/telefono.svg",
  mail: "/images/iconos/correo.svg",
};

function channelHref(icon: string, text: string): string | undefined {
  if (icon === "phone") return `tel:${text.replace(/[^\d+]/g, "")}`;
  if (icon === "mail") return `mailto:${text.trim()}`;
  return undefined;
}

export default function ContactChannels({ query, variables, data: initialData, locale }: TinaSectionProps) {
  const { data } = useTina({ query, variables, data: initialData });
  const channels = (data?.contactPage?.channels || []).filter(Boolean);

  return (
    <div className="flex flex-col gap-2.5 md:gap-4 lg:col-start-2 lg:row-start-1">
      {channels.map((channel: any, i: number) => {
        const text = tField(channel, "text", locale);
        const href = channelHref(channel.icon, text);
        return (
          <div key={i} data-reveal>
            <div className="flex items-start gap-4 rounded-2xl border border-line p-[18px] transition-[border-color,transform] duration-300 hover:border-brand-primary md:gap-[22px] md:rounded-3xl md:p-7 md:hover:translate-x-1">
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-surface-mint md:h-16 md:w-16 md:rounded-[18px]">
                {CHANNEL_ICONS[channel.icon] && <img src={CHANNEL_ICONS[channel.icon]} alt="" className="h-[22px] w-[22px] md:h-[26px] md:w-[26px]" loading="lazy" />}
              </span>
              <div className="min-w-0">
                <div className="text-body-base font-medium md:text-subtitle-sm" data-tina-field={tinaField(channel, "title")}>{tField(channel, "title", locale)}</div>
                <div className="mt-1 whitespace-pre-line break-words text-body-sm text-content-muted md:mt-2 md:text-body-base md:leading-relaxed" data-tina-field={tinaField(channel, "text")}>
                  {href ? <a href={href} className="hover:text-brand-primary">{text}</a> : text}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
