export const toolsUiCopy = {
  savingsCalculator: {
    bn: {
      eyebrow: "খরচ সাশ্রয় ক্যালকুলেটর",
      title: "দালাল ছাড়া সরাসরি আবেদন করলে কত টাকা বাঁচবে?",
      brokerLabel: "গড় দালাল/এজেন্সি খরচ",
      legalLabel: "আনুমানিক লিগ্যাল খরচ",
      savedLabel: "আপনার আনুমানিক সাশ্রয়",
      routeLabel: "লিগ্যাল ডিরেক্ট রুট",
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
      title: "ডকুমেন্ট প্রস্তুতির অগ্রগতি",
      subtitlePrefix: "আপনার অগ্রগতি স্বয়ংক্রিয়ভাবে সেভ থাকে। আনুমানিক সময়: ",
      doneLabel: "সম্পন্ন",
      printLabel: "প্রিন্ট / PDF",
      resetLabel: "রিসেট",
      resetToast: "চেকলিস্ট রিসেট হয়েছে।",
      completeToast: "১০০% ডকুমেন্ট প্রস্তুত! এখন সরাসরি আবেদন করতে পারবেন।",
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
      eyebrow: "প্রতারণা যাচাই",
      title: "অফার লেটার ও দালাল সতর্কতা চেকার",
      description: "আপনার প্রাপ্ত অফারে নিচের কোনো লক্ষণ থাকলে টিক দিন।",
      cta: "হোয়াটসঅ্যাপে যাচাই পরামর্শ নিন",
      highRiskTitle: "উচ্চ ঝুঁকি — কোনো টাকা দেবেন না!",
      highRiskBody:
        "এটি ভুয়া অফার বা দালাল ফাঁদ হওয়ার প্রবল সম্ভাবনা আছে। অফিশিয়াল পোর্টালে সরাসরি যাচাই করুন।",
      cautionTitle: "সতর্ক থাকুন — আগে যাচাই করুন",
      cautionBody:
        "একটি সতর্কতা পাওয়া গেছে। কোনো টাকা বা পাসপোর্ট দেওয়ার আগে অফিশিয়াল সোর্স চেক করুন।",
      safeTitle: "কোনো রেড-ফ্ল্যাগ নির্বাচিত নয়",
      safeBody:
        "বৈধ বিদেশি চাকরি কখনোই ইন্টারভিউয়ের জন্য অগ্রিম টাকা চায় না।",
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
