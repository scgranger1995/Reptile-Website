export function validateRequired(
  value: string | undefined | null,
  fieldName: string
): string | null {
  if (!value || value.trim().length === 0) {
    return `${fieldName} is required`;
  }
  return null;
}

export function validateUrl(value: string | undefined | null): string | null {
  if (!value || value.trim().length === 0) {
    return null; // Not required by default; use validateRequired separately if needed
  }
  try {
    new URL(value);
    return null;
  } catch {
    return 'Please enter a valid URL (e.g. https://example.com/image.jpg)';
  }
}
