const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const EN_DIGITS = '0123456789';

export function faToEn(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => EN_DIGITS[FA_DIGITS.indexOf(d)])
    .replace(/[٠-٩]/g, (d) => EN_DIGITS[AR_DIGITS.indexOf(d)]);
}

export function parsePrice(price: string): number {
  const clean = faToEn(price).replace(/[^\d]/g, '');
  const n = Number(clean);
  return Number.isFinite(n) ? n : 0;
}

export function formatPrice(n: number): string {
  return n.toLocaleString('fa-IR');
}
