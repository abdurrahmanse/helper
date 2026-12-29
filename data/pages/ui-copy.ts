export const toolsUiCopy = {
  savingsCalculator: {
    bn: {
      eyebrow: "খরচ বাঁচানোর হিসাব",
      title: "দালাল ছাড়া নিজে আবেদন করলে আপনার কত টাকা বাঁচবে?",
      brokerLabel: "দালাল ধরলে সাধারণত যা খরচ হয়",
      legalLabel: "নিজে বৈধভাবে গেলে যা খরচ হয়",
      savedLabel: "আপনার পকেটে যা বাঁচবে",
      routeLabel: "নিজে আবেদন করার বৈধ রাস্তা",
    },
    en: {
      eyebrow: "Cost Savings Estimator",
      title: "How Much You Save Going Direct vs. Broker",
      brokerLabel: "Avg. Broker Trap Cost",
      legalLabel: "Est. Direct Legal Cost",
      savedLabel: "Estimated Money Saved",
      routeLabel: "Direct Legal Route",
    },
  },
  documentTracker: {
    bn: {
      title: "আপনার কাগজপত্র কতটা রেডি হলো",
      subtitlePrefix: "আপনি যা টিক দেবেন, এখানেই অটো সেভ হয়ে থাকবে। আনুমানিক সময়: ",
      doneLabel: "রেডি",
      printLabel: "প্রিন্ট / PDF",
      resetLabel: "রিসেট",
      resetToast: "চেকলিস্ট রিসেট করা হয়েছে।",
      completeToast: "বাহ! সব কাগজপত্র রেডি—এখন নিশ্চিন্তে সরাসরি আবেদন করতে পারবেন।",
    },
    en: {
      title: "Document Readiness Tracker",
      subtitlePrefix: "Progress saves locally. Estimated target departure: ",
      doneLabel: "done",
      printLabel: "Print / PDF",
      resetLabel: "Reset",
      resetToast: "Checklist reset.",
      completeToast:
        "100% Document Packet Ready! You can now file applications.",
    },
  },
  scamChecker: {
    bn: {
      eyebrow: "ভুয়া অফার চেনা",
      title: "আপনার জব অফারটা আসল নাকি দালালের ফাঁদ—যাচাই করুন",
      description: "আপনার হাতে যে জব অফারটা এসেছে, তাতে নিচের কোনো একটা লক্ষণ দেখলেই টিক দিন।",
      cta: "হোয়াটসঅ্যাপে যাচাই পরামর্শ নিন",
      highRiskTitle: "খুব সাবধান — এক টাকাও দেবেন না!",
      highRiskBody:
        "এটা ভুয়া অফার বা দালালের ফাঁদ হওয়ার খুব বড় ঝুঁকি আছে। টাকা বা পাসপোর্ট দেওয়ার আগে কোম্পানির আসল ওয়েবসাইটে যাচাই করুন।",
      cautionTitle: "সাবধান থাকুন — আগে ভালোমতো যাচাই করুন",
      cautionBody:
        "একটা সন্দেহজনক লক্ষণ পাওয়া গেছে। কোনো টাকা বা পাসপোর্ট দেওয়ার আগে অবশ্যই আসল সোর্স থেকে নিশ্চিত হয়ে নিন।",
      safeTitle: "এখনো কোনো সন্দেহজনক কিছু সিলেক্ট করেননি",
      safeBody:
        "মনে রাখবেন, আসল বিদেশি কোম্পানি কখনোই ইন্টারভিউ বা অফার লেটারের জন্য আগে টাকা চায় না।",
    },
    en: {
      eyebrow: "Scam Check",
      title: "Offer-Letter Red-Flag Checker",
      description: "Check any warning sign present in your job offer.",
      cta: "Ask on WhatsApp",
      highRiskTitle: "High Scam Risk — Do Not Pay!",
      highRiskBody:
        "Strong signs of a fake offer or broker scam. Verify directly on the employer's official portal.",
      cautionTitle: "Caution — Verify Before Acting",
      cautionBody:
        "One warning sign detected. Always verify directly before sharing money or your passport.",
      safeTitle: "No Red Flags Selected",
      safeBody:
        "Genuine overseas employers never charge upfront fees for job interviews.",
    },
  },
} as const;
