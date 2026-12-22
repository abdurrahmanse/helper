"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useContactMutation } from "@/modules/marketing/hooks";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/modules/marketing/schema";
import type { Locale } from "@/providers/locale-provider";
import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactFormPanel({ locale }: { locale: Locale }) {
  const isBn = locale === "bn";
  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<ContactInquiryInput>({
    resolver: zodResolver(contactInquirySchema),
  });

  const { mutate, isPending } = useContactMutation(() => reset());

  const handleWhatsAppHandoff = () => {
    const v = getValues();
    const body = [
      "Hello HELPER Desk,",
      v.name ? `Name: ${v.name}` : "",
      v.topic ? `Profession / Target: ${v.topic}` : "",
      v.message ? `Message: ${v.message}` : "I would like global career guidance.",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(body)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="lg:col-span-7 bg-card p-8 text-card-foreground sm:p-10 lg:p-12">
      <form onSubmit={handleSubmit((v) => mutate(v))} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="contact-name"
            label={isBn ? "আপনার নাম" : "Full Name"}
            error={errors.name?.message}
          >
            <Input
              id="contact-name"
              placeholder={isBn ? "আপনার পুরো নাম" : "Your name"}
              {...register("name")}
            />
          </FormField>

          <FormField
            id="contact-email"
            label={isBn ? "ইমেইল" : "Email Address"}
            error={errors.email?.message}
          >
            <Input
              id="contact-email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
          </FormField>
        </div>

        <FormField
          id="contact-topic"
          label={isBn ? "পেশা ও পছন্দের দেশ" : "Profession & Target Country"}
          error={errors.topic?.message}
        >
          <Input
            id="contact-topic"
            placeholder={
              isBn
                ? "যেমন: ডাক্তার (ইউকে) / ইঞ্জিনিয়ার (জার্মানি)"
                : "e.g., Doctor targeting UK / Engineer targeting Germany"
            }
            {...register("topic")}
          />
        </FormField>

        <FormField
          id="contact-message"
          label={isBn ? "বিস্তারিত বার্তা" : "Message"}
          error={errors.message?.message}
        >
          <Textarea
            id="contact-message"
            placeholder={
              isBn
                ? "কীভাবে সহায়তা করতে পারি সংক্ষেপে লিখুন..."
                : "Tell us how we can guide your preparation..."
            }
            {...register("message")}
          />
        </FormField>

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button
            type="submit"
            size="lg"
            className="flex-1 rounded-full"
            disabled={isPending}
          >
            {isBn ? "বার্তা পাঠান" : "Send Inquiry"}
            <Send className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={handleWhatsAppHandoff}
            className="rounded-full border-[#25D366]/50 text-[#15803d] hover:bg-[#25D366]/10 dark:text-[#4ade80]"
          >
            <MessageCircle className="h-4 w-4" />
            {isBn ? "হোয়াটসঅ্যাপে পাঠান" : "Send via WhatsApp"}
          </Button>
        </div>
      </form>
    </div>
  );
}
