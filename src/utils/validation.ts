/**
 * Validates Nigerian phone numbers.
 * Accepts standard formats:
 * - 09069687025, 08134567890, 07012345678, 09123456789 (11 digits starting with 07, 08, 09)
 * - +2349069687025, 2349069687025 (13 digits or 14 with +)
 */
export function isValidNigerianPhone(phone: string): boolean {
  if (!phone) return false;
  const cleaned = phone.replace(/[\s\-\(\)]/g, '');
  const phoneRegex = /^(?:\+?234|0)[789][01]\d{8}$/;
  return phoneRegex.test(cleaned);
}

/**
 * Formats a raw phone string into international format without + or leading 0
 * e.g. "09069687025" -> "2349069687025"
 */
export function formatWhatsAppPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    return '234' + cleaned.substring(1);
  }
  if (cleaned.startsWith('234')) {
    return cleaned;
  }
  return '234' + cleaned;
}

/**
 * Checks if a date (YYYY-MM-DD) and time (HH:mm) string is in the past.
 */
export function isDateTimeInPast(dateStr: string, timeStr: string): boolean {
  if (!dateStr || !timeStr) return false;
  const selected = new Date(`${dateStr}T${timeStr}`);
  const now = new Date();
  // Buffer of 5 mins for tolerance
  return selected.getTime() < now.getTime() - 5 * 60 * 1000;
}
