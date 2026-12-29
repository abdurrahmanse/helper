import type { LegalPageContent } from "@/modules/marketing/types";

export const legalPageContent: Record<"bn" | "en", LegalPageContent> = {
  bn: {
    banner: {
      eyebrow: "স্বচ্ছতা ও নীতিমালা",
      title: "আমাদের কাজের নিয়মকানুন ও আপনার তথ্যের নিরাপত্তা",
      description:
        "একদম খোলামেলা ও বৈধ গাইড—আপনার পাসপোর্ট, ইমেইল আর তথ্য সবসময় আপনার নিজের কাছেই থাকবে।",
      badge: "১০০% স্বচ্ছ",
    },
    pillars: [
      {
        iconKey: "shield",
        tag: "০ টাকা দালাল ফি",
        title: "আমি কোনো এজেন্সি বা দালাল নই",
        text: "টাকা নিয়ে চাকরি বা ভিসার মিথ্যা গ্যারান্টি দিই না—শুধু নিজে আবেদন করার আসল ও বৈধ রাস্তাটা দেখাই।",
      },
      {
        iconKey: "key",
        tag: "সবকিছু নিজের হাতে",
        title: "১০০% বৈধ ও নিজের নিয়ন্ত্রণে",
        text: "আপনার আসল পাসপোর্ট, ইমেইল আর চাকরির আবেদন—সবকিছুর চাবি সবসময় আপনার নিজের হাতেই থাকবে।",
      },
      {
        iconKey: "lock",
        tag: "তথ্য নিরাপদ",
        title: "আপনার তথ্য একদম নিরাপদ",
        text: "আপনি যে তথ্য বা সিভি দেবেন, তা কখনোই কোনো দালাল বা অন্য কারও হাতে দেওয়া হয় না।",
      },
    ],
    doTitle: "আমি যা করি",
    doList: [
      "আসল জব পোর্টাল চেনা ও আন্তর্জাতিক মানের সিভি তৈরি",
      "ই-পাসপোর্ট, পুলিশ ক্লিয়ারেন্স, MOFA ও BMET-এর সঠিক নিয়ম জানানো",
      "ভুয়া অফার লেটার আর দালালের ফাঁদ থেকে সাবধান করা",
    ],
    dontTitle: "আমি যা কখনোই করি না",
    dontList: [
      "টাকার বিনিময়ে চাকরি বা ভিসার গ্যারান্টি দেওয়া",
      "কারও মূল পাসপোর্ট নিজের কাছে জমা রাখা",
      "কোনো দালালি বা গোপন কমিশন নেওয়া",
    ],
  },
  en: {
    banner: {
      eyebrow: "Legal & Privacy",
      title: "Transparency & Privacy",
      description: "Independent guidance and full protection of your data.",
      badge: "100% Transparent",
    },
    pillars: [
      {
        iconKey: "shield",
        tag: "$0 Broker Fee",
        title: "Not an Agency",
        text: "Independent manpower guidance—never guaranteed jobs or visas.",
      },
      {
        iconKey: "key",
        tag: "Full Control",
        title: "100% Legal Route",
        text: "Your passport, email, and applications stay in your hands.",
      },
      {
        iconKey: "lock",
        tag: "Private Data",
        title: "Strict Privacy",
        text: "Your details are never sold or shared with brokers.",
      },
    ],
    doTitle: "What We Do",
    doList: [
      "Official job portal & ATS CV guidance",
      "e-Passport, PCC, MOFA & BMET clarity",
      "Scam & broker red-flag awareness",
    ],
    dontTitle: "What We Never Do",
    dontList: [
      "Fake job or visa guarantees",
      "Hold your original passport",
      "Charge broker commissions",
    ],
  },
};
