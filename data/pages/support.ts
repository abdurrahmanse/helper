export const whatsappSupportData = {
  phoneDisplay: "+880 1705-952160",
  phoneHref: "tel:+8801705952160",
  trigger: {
    bn: {
      ariaLabel: "হোয়াটসঅ্যাপ সাপোর্ট খুলুন",
      title: "সাহায্য লাগবে?",
      subtitle: "হোয়াটসঅ্যাপ • ০১৭০৫-৯৫২১৬০",
    },
    en: {
      ariaLabel: "Open WhatsApp support",
      title: "Need Help?",
      subtitle: "WhatsApp • 01705-952160",
    },
  },
  card: {
    bn: {
      name: "আবদুর রহমান",
      prompt: "কোন বিষয়ে সাহায্য চান? ট্যাপ করুন:",
      startChat: "সরাসরি হোয়াটসঅ্যাপ চ্যাট",
      defaultMsg:
        "আসসালামু আলাইকুম আবদুর রহমান ভাই, বিদেশে বৈধভাবে চাকরির ব্যাপারে আপনার সাহায্য চাই।",
    },
    en: {
      name: "Abdur Rahman",
      prompt: "Pick a topic for instant WhatsApp chat:",
      startChat: "Start WhatsApp Chat",
      defaultMsg:
        "Hello Abdur Rahman, I would like guidance on legal overseas job applications.",
    },
  },
  quickTopics: [
    {
      id: "cv" as const,
      tone: "bg-brand-teal-soft text-brand-teal",
      label: "International ATS CV Help",
      labelBn: "আন্তর্জাতিক সিভি নিয়ে সাহায্য",
      msg: "Hello HELPER, I need guidance on preparing my International ATS CV.",
      msgBn:
        "আসসালামু আলাইকুম, আমি আন্তর্জাতিক মানের ATS সিভি তৈরির ব্যাপারে সাহায্য চাই।",
    },
    {
      id: "docs" as const,
      tone: "bg-brand-gold-soft text-brand-gold",
      label: "Passport, PCC & BMET Docs",
      labelBn: "পাসপোর্ট, PCC ও BMET কাগজপত্র",
      msg: "Hello HELPER, I need guidance on e-Passport, PCC, MOFA, or BMET steps.",
      msgBn:
        "আসসালামু আলাইকুম, আমি ই-পাসপোর্ট, PCC, MOFA বা BMET কাগজপত্র নিয়ে জানতে চাই।",
    },
    {
      id: "jobs" as const,
      tone: "bg-accent/12 text-accent",
      label: "Direct Overseas Job Apply",
      labelBn: "দালাল ছাড়া বিদেশে চাকরির আবেদন",
      msg: "Hello HELPER, I want to learn how to apply directly for legal overseas jobs.",
      msgBn:
        "আসসালামু আলাইকুম, আমি দালাল ছাড়া বৈধভাবে বিদেশে চাকরির আবেদন সম্পর্কে জানতে চাই।",
    },
  ],
} as const;
