export function normalizeArgentineMobile(value: string): string | null {
  if (!/^[\d\s-]+$/.test(value)) return null;

  const national = value.replace(/[\s-]/g, "");
  return /^(?:11|[23]\d)\d{8}$/.test(national) ? `+549${national}` : null;
}
