// Shared form submission for the site's lead forms.
//
// Submissions go to Formspree. If a form isn't configured (no form ID) or
// Formspree rejects the request, the caller gets an honest failure so the UI
// can say so and offer WhatsApp instead. Never report success without a
// confirmed delivery.

export const WHATSAPP_NUMBER = "2349158445714";

export type SubmitResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed" };

/**
 * Posts a submission to Formspree.
 *
 * `formId` must come from a literal `process.env.NEXT_PUBLIC_...` reference in
 * the calling component, so Next.js inlines it at build time.
 */
export async function submitToFormspree(
  formId: string | undefined,
  payload: Record<string, string | undefined>
): Promise<SubmitResult> {
  if (!formId) return { ok: false, reason: "not_configured" };

  try {
    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    return response.ok ? { ok: true } : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}

/**
 * Builds a wa.me link whose pre-filled message contains the visitor's form
 * details, so a failed submission can still reach the farm.
 */
export function whatsappFallbackUrl(
  heading: string,
  fields: Record<string, string | undefined>
): string {
  const lines = Object.entries(fields)
    .filter(([, value]) => value && value.trim())
    .map(([label, value]) => `${label}: ${value!.trim()}`);
  const text = [heading, "", ...lines].join("\n");
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
