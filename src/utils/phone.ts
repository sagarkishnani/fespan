const MIN_DIALABLE_DIGITS = 7;

export function phoneHref(phone: string | null | undefined): string | null {
  const dialable = (phone || "").replace(/[^\d+]/g, "");
  const digitCount = dialable.replace(/\D/g, "").length;
  return digitCount >= MIN_DIALABLE_DIGITS ? `tel:${dialable}` : null;
}
