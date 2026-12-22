"use client";

import * as React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Globe2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useContactMutation } from "@/modules/marketing/hooks";
import {
  contactInquirySchema,
  type ContactInquiryInput,
} from "@/modules/marketing/schema";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactSection() {
  const { locale } = useLocale();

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

  const onSubmit = (values: ContactInquiryInput) => {
    mutate(values);
  };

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
    <section id="contact" className="bg-background py-20 sm:py-24">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-lg">
          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between border-b border-border bg-secondary/50 p-8 text-foreground lg:border-b-0 lg:border-r sm:p-10 lg:p-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-primary/25">
                    <Image
                      src="/images/abdurrahman.jpg"
                      alt="Abdur Rahman — HELPER Guidance Desk"
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      {locale === "bn" ? "আবদুর রহমান" : "Abdur Rahman"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {locale === "bn"
                        ? "ফাউন্ডার • HELPER গ্লোবাল ক্যারিয়ার ডেস্ক"
                        : "Founder • HELPER Global Career Desk"}
                    </p>
                  </div>
                </div>
                <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {locale === "bn"
                    ? "আপনার গ্লোবাল ক্যারিয়ারের পরবর্তী ধাপ শুরু করুন।"
                    : "Let's Map Your Next International Move."}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {locale === "bn"
                    ? "সিভি, পাসপোর্ট, ডকুমেন্টেশন বা সরাসরি বিদেশি চাকরিতে আবেদন নিয়ে যেকোনো প্রশ্ন পাঠান।"
                    : "Reach out with questions about CVs, documents, direct applications, or country pathways—worldwide."}
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                <p className="flex items-center gap-3">
                  <Globe2 className="h-4 w-4 text-primary" />
                  {locale === "bn"
                    ? "গ্লোবাল অনলাইন গাইডেন্স ডেস্ক • বিশ্বজুড়ে সেবা"
                    : siteConfig.address}
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  {siteConfig.phone}
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  {siteConfig.email}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-card p-8 text-card-foreground sm:p-10 lg:p-12">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name">
                      {locale === "bn" ? "আপনার নাম" : "Full Name"}
                    </Label>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive">
                        {errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-email">
                      {locale === "bn" ? "ইমেইল" : "Email Address"}
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-topic">
                    {locale === "bn"
                      ? "পেশা ও পছন্দের দেশ"
                      : "Profession & Target Country"}
                  </Label>
                  <Input
                    id="contact-topic"
                    placeholder="e.g., Doctor targeting UK / Software Engineer targeting Germany"
                    {...register("topic")}
                  />
                  {errors.topic && (
                    <p className="text-xs text-destructive">
                      {errors.topic.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contact-message">
                    {locale === "bn" ? "বিস্তারিত বার্তা" : "Message"}
                  </Label>
                  <Textarea
                    id="contact-message"
                    placeholder="Tell us how we can guide your international career preparation..."
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 rounded-full"
                    disabled={isPending}
                  >
                    {locale === "bn" ? "বার্তা পাঠান" : "Send Inquiry"}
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
                    {locale === "bn" ? "হোয়াটসঅ্যাপে পাঠান" : "Send via WhatsApp"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
