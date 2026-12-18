import { tinaField } from "tinacms/dist/react";
import type { Locale } from "../../i18n/config";
import { tField } from "../../utils/i18n";
import { phoneHref } from "../../utils/phone";

type Variant = "footer" | "drawer";

interface Props {
  contacts: any[] | null | undefined;
  locale: Locale;
  variant: Variant;
}

const VARIANTS: Record<Variant, { list: string; row: string; icon: string }> = {
  footer: {
    list: "flex flex-col gap-5 md:mt-3.5",
    row: "flex items-center gap-3 text-accent max-md:min-h-11 max-md:text-body-md md:text-body-sm",
    icon: "h-5 w-5",
  },
  drawer: {
    list: "flex flex-col gap-3 text-body-sm",
    row: "flex min-h-11 items-center gap-2.5 text-accent",
    icon: "h-[18px] w-[18px]",
  },
};

function ContactPhone({ phone, rowClass, iconClass }: { phone: string; rowClass: string; iconClass: string }) {
  const href = phoneHref(phone);
  const icon = <img src="/images/iconos/telefono.svg" alt="" className={iconClass} loading="lazy" />;
  if (!href) {
    return <span className={rowClass}>{icon}{phone}</span>;
  }
  return (
    <a href={href} className={`${rowClass} hover:text-brand-primary`}>
      {icon}
      {phone}
    </a>
  );
}

export default function ContactLinks({ contacts, locale, variant }: Props) {
  const items = (contacts || []).filter((contact) => contact && (contact.phone || contact.email));
  if (items.length === 0) return null;
  const styles = VARIANTS[variant];

  return (
    <div className={styles.list}>
      {items.map((contact, i) => (
        <div key={i} className="flex flex-col md:gap-2">
          {contact.label && (
            <span className="text-overline uppercase text-content-muted" data-tina-field={tinaField(contact, "label")}>
              {tField(contact, "label", locale)}
            </span>
          )}
          {contact.phone && <ContactPhone phone={contact.phone} rowClass={styles.row} iconClass={styles.icon} />}
          {contact.email && (
            <a href={`mailto:${contact.email}`} className={`${styles.row} break-all hover:text-brand-primary`}>
              <img src="/images/iconos/correo.svg" alt="" className={styles.icon} loading="lazy" />
              {contact.email}
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
