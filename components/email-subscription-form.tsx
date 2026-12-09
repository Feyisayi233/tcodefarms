"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useId, useState } from "react";
import { Toast } from "@/components/ui/toast";
import { FormSendError } from "@/components/form-send-error";
import { submitToFormspree, whatsappFallbackUrl } from "@/lib/forms";

const emailSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type EmailFormData = z.infer<typeof emailSchema>;

interface EmailSubscriptionFormProps {
  productName: string;
}

export function EmailSubscriptionForm({ productName }: EmailSubscriptionFormProps) {
  // Unique per instance: this form appears more than once on a page
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [showToast, setShowToast] = useState(false);
  // WhatsApp link with the visitor's details, set when sending fails
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
  });

  const onSubmit = async (data: EmailFormData) => {
    setFallbackUrl(null);
    const result = await submitToFormspree(
      process.env.NEXT_PUBLIC_FORMSPREE_SUBSCRIPTION_FORM_ID,
      {
        email: data.email,
        product: productName,
        _subject: `Email Subscription: ${productName}`,
      }
    );

    if (result.ok) {
      setShowToast(true);
      reset();
      return;
    }

    // Keep the visitor's input and offer WhatsApp so the request isn't lost
    setFallbackUrl(
      whatsappFallbackUrl(
        `Hello Tcode Farms! Please let me know when ${productName} are available.`,
        { Email: data.email }
      )
    );
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor={inputId} className="sr-only">
            Email address for {productName} subscription
          </label>
          <Input
            id={inputId}
            type="email"
            placeholder="Enter your email address"
            {...register("email")}
            className="w-full bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-[#008751] focus:ring-[#008751]"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? errorId : undefined}
          />
          {errors.email && (
            <p id={errorId} className="mt-1 text-sm text-red-500" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-[#008751] to-[#00b366] hover:from-[#00b366] hover:to-[#008751] text-white border-0"
        >
          {isSubmitting ? "Subscribing..." : "Subscribe to be notified"}
        </Button>

        {fallbackUrl && <FormSendError whatsappUrl={fallbackUrl} />}
      </form>
      {showToast && (
        <Toast
          message="Thank you! We&apos;ll notify you when this product is available."
          onClose={() => setShowToast(false)}
        />
      )}
    </>
  );
}
