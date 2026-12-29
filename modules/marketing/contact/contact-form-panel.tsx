"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Briefcase,
  Mail,
  MessageCircle,
  MessageSquareText,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/links";
import { useContactMutation } from "@/modules/marketing/hooks";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/modules/marketing/schema";
import type { Locale } from "@/providers/locale-provider";
import { ActionButton } from "@/components/shared/action-button";
import { FormField } from "@/components/shared/form-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function buildContactWhatsAppHref(v: Partial<ContactInquiryInput>): string {
  const body = [
    "Hello HELPER Desk,",
    v.name ? `Name: ${v.name}` : "",
    v.topic ? `Profession / Target: ${v.topic}` : "",
    v.message ? `Message: ${v.message}` : "I would like global career guidance.",
  ]
    .filter(Boolean)
    .join("\n");
  return buildWhatsAppUrl(body);
}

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

  return (
    <div className="bg-card p-5 text-card-foreground xs:p-6 sm:p-10 lg:col-span-7 lg:p-12">
      <form onSubmit={handleSubmit((v) => mutate(v))} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="contact-name"
            label={isBn ? "আপনার নাম" : "Full Name"}
            icon={<User className="h-3.5 w-3.5 text-brand-teal" />}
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
            icon={<Mail className="h-3.5 w-3.5 text-accent" />}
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
          icon={<Briefcase className="h-3.5 w-3.5 text-brand-gold" />}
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
          icon={<MessageSquareText className="h-3.5 w-3.5 text-primary" />}
          error={errors.message?.message}
        >
          <Textarea
            id="contact-message"
            placeholder={
              isBn
                ? "কীভাবে সাহায্য করতে পারি সংক্ষেপে লিখুন..."
                : "Tell us how we can guide your preparation..."
            }
            {...register("message")}
          />
        </FormField>

        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
          <ActionButton
            type="submit"
            size="lg"
            className="flex-1"
            loading={isPending}
            loadingText={isBn ? "পাঠানো হচ্ছে..." : "Sending..."}
          >
            <Send className="h-4 w-4" />
            {isBn ? "বার্তা পাঠান" : "Send Inquiry"}
          </ActionButton>
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={() =>
              window.open(
                buildContactWhatsAppHref(getValues()),
                "_blank",
                "noopener,noreferrer"
              )
            }
            className="rounded-full border-[#25D366]/50 text-[#15803d] hover:bg-[#25D366]/10 dark:text-[#4ade80]"
          >
            <MessageCircle className="h-4 w-4" />
            {isBn ? "হোয়াটসঅ্যাপে পাঠান" : "Send via WhatsApp"}
          </Button>
        </div>

        <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-teal" />
          <span>
            {isBn
              ? "আপনার তথ্য একদম নিরাপদ — শুধু সরাসরি গাইডেন্সের জন্য ব্যবহৃত হবে।"
              : "Your details stay private — used only for direct guidance."}
          </span>
        </p>
      </form>
    </div>
  );
}
