export function isExternalHttpUrl(href: string): boolean {
  return /^https?:\/\//i.test(href.trim());
}

export function getExternalAnchorAttributes(href: string): {
  target?: '_blank';
  rel?: 'noopener noreferrer';
} {
  if (!isExternalHttpUrl(href)) {
    return {};
  }
  return {
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}

export async function copyTextSafely(
  text: string,
  clipboard?: { writeText: (value: string) => Promise<void> }
): Promise<boolean> {
  if (clipboard && typeof clipboard.writeText === 'function') {
    try {
      await clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand fallback when running in restricted frames
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function formatPhoneForDisplay(phone: string): string {
  return phone.trim();
}
