import { AlertCircle, MessageCircle } from "lucide-react";

interface FormSendErrorProps {
  whatsappUrl: string;
}

/**
 * Shown when a form could not be delivered. Offers WhatsApp with the
 * visitor's details pre-filled so the enquiry isn't lost.
 */
export function FormSendError({ whatsappUrl }: FormSendErrorProps) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
    >
      <div className="flex items-start gap-2">
        <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Sorry, we couldn&apos;t send this right now. Your details are still
          here. Please send them to us on WhatsApp instead.
        </p>
      </div>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3 font-bold text-white transition-colors hover:bg-[#20BD5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008751] focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Send on WhatsApp instead
      </a>
    </div>
  );
}
