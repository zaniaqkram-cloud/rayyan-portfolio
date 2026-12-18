export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function formatCounterDisplay(value: number): string {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return String(clamped).padStart(3, '0');
}

export function computeEaseOutProgress(elapsedMs: number, durationMs: number): number {
  if (durationMs <= 0) return 100;
  const t = Math.max(0, Math.min(1, elapsedMs / durationMs));
  // Smooth cubic ease-out so the counter decelerates naturally toward 100
  const eased = 1 - Math.pow(1 - t, 3);
  return Math.min(100, Math.round(eased * 100));
}

export function getNextCyclicIndex(currentIndex: number, totalLength: number): number {
  if (totalLength <= 0) return 0;
  return (currentIndex + 1) % totalLength;
}

export function shouldSkipLoadingFromSearch(search: string): boolean {
  if (!search) return false;
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function filterProjectsByCategory<T extends { category: string }>(
  items: readonly T[],
  selectedCategory: string
): T[] {
  if (!selectedCategory || selectedCategory === 'All') {
    return [...items];
  }
  return items.filter((item) => item.category.toLowerCase() === selectedCategory.toLowerCase());
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Please share a brief note (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
