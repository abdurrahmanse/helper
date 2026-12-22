"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/src/config/site";
import { Container } from "@/src/components/shared/container";
import { SectionHeader } from "@/src/components/shared/section-header";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { Card, CardContent } from "@/src/components/ui/card";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  topic: z.string().min(3, "Briefly mention your profession or question."),
  message: z.string().min(10, "Please add at least a short message."),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactValues) => {
    await new Promise((r) => setTimeout(r, 400));
    toast.success(
      `Thanks, ${values.name}! Your inquiry has been sent to the HELPER guidance desk.`
    );
    reset();
  };

  return (
    <section
      id="contact"
      className="border-t border-border bg-primary text-primary-foreground py-20"
    >
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5 space-y-6">
          <SectionHeader
            eyebrow="Contact HELPER"
            title="Start Your Global Career Roadmap Today"
            description="Have a question about CV formats, direct applications, work visas, or PR eligibility? Reach out to our independent guidance desk."
            className="[&_h2]:text-white [&_p]:text-white/80"
          />

          <div className="space-y-3 text-sm text-white/85">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-white" />
              {siteConfig.address}
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-white" />
              {siteConfig.phone}
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-white" />
              {siteConfig.email}
            </p>
          </div>

          <p className="text-xs leading-relaxed text-white/70">
            Independent career guidance profile — no agency fees, no guaranteed
            job or visa claims.
          </p>
        </div>

        <Card className="lg:col-span-7 border-white/15 bg-card text-card-foreground shadow-xl">
          <CardContent className="p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">Your Name</Label>
                  <Input
                    id="contact-name"
                    placeholder="Full name"
                    {...register("name")}
                  />
                  {errors.name && (
                    <p className="text-xs text-destructive">
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">Email</Label>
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
                <Label htmlFor="contact-topic">Profession &amp; Target Country</Label>
                <Input
                  id="contact-topic"
                  placeholder="e.g., Registered Nurse targeting UK / Germany"
                  {...register("topic")}
                />
                {errors.topic && (
                  <p className="text-xs text-destructive">
                    {errors.topic.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-message">How can we guide you?</Label>
                <Textarea
                  id="contact-message"
                  placeholder="Ask about CV prep, direct applications, work visa checklists, or PR pathways..."
                  {...register("message")}
                />
                {errors.message && (
                  <p className="text-xs text-destructive">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                Send Message to Guidance Desk
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </Container>
    </section>
  );
}
