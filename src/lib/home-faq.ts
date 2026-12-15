import { LAUNCH_GUARANTEE_LINE } from "./launch-copy";

export type HomeFaq = {
  id: string;
  question: string;
  answer: string;
  sortOrder: number;
};

/**
 * Approved homepage FAQ (v3, Option B). Shown when the CMS has no published FAQs.
 * No prices, testimonials, SMS, or call buttons inside answers.
 */
export const HOME_FAQS: HomeFaq[] = [
  {
    id: "home-faq-1",
    sortOrder: 0,
    question: "Why not just use ChatGPT?",
    answer:
      "You can, and many owners start there. The usual gap isn't the AI, it's that tabs and saved prompts never turn into work that runs consistently without you. Roger picks the right platform for your workflow (Grok Bot, OpenAI Dots, Meta Muse or Claude Cowork), sets up two AI teammates on real jobs with his AI team helping, sets approval rules and tests them live. Then he backs it with a written free-fix guarantee, with the terms in question 5.",
  },
  {
    id: "home-faq-2",
    sortOrder: 1,
    question: "Who actually does the work?",
    answer:
      "Roger does. He sets up your teammates himself, with his own AI team helping, and he checks the work himself. He also schedules with you and takes your calls, so you deal with one person from the first conversation to your setup session.",
  },
  {
    id: "home-faq-3",
    sortOrder: 2,
    question: "Do I own the accounts and logins?",
    answer:
      "Yes. Tool accounts stay in your name and you pay the platform vendor directly. CerpaMedia is added as a collaborator, not a landlord, and Roger never asks for your passwords. If your plan has no collaborator seat, Roger sets it up on your device while you're signed in, with his AI team helping, and you keep full access whether or not you keep working with CerpaMedia.",
  },
  {
    id: "home-faq-4",
    sortOrder: 3,
    question: "Will it send or spend anything without my OK?",
    answer:
      "No. Nothing sends, spends or deletes without your OK. Your teammates draft, flag and queue, and you review and approve.",
  },
  {
    id: "home-faq-5",
    sortOrder: 4,
    question: "What happens if something breaks, or it doesn't save me time?",
    answer: `${LAUNCH_GUARANTEE_LINE} A fix means getting that teammate doing the job it was set up for. New features, delays on your side, outages at other companies and vendor costs aren't covered. You keep the accounts and the setup either way.`,
  },
  {
    id: "home-faq-6",
    sortOrder: 5,
    question: "What do you need from me and my team?",
    answer:
      "A 15-minute intake form (which jobs you want handled, what tools you already use, which approvals you need) and your time in the setup session, where Roger sets up your teammates with his AI team helping. During the guarantee window, you keep your tool account paid and active and use your teammate at least once per business day. That's it.",
  },
  {
    id: "home-faq-7",
    sortOrder: 6,
    question: "How long does setup take?",
    answer:
      "Your first two AI teammates are working in 14 days. Setup is either one 2-hour in-person visit (if you're within 60 minutes of Woodstock, GA by Google Maps at booking) or two 1-hour virtual sessions on Zoom or Microsoft Teams. Two weeks after the launch session, Roger reviews your scorecard with you.",
  },
  {
    id: "home-faq-8",
    sortOrder: 7,
    question: "What if I'm not technical?",
    answer:
      "You don't need to be. Roger picks the tool, sets up the jobs with his AI team helping and tests them live with you. You get a one-page owner's guide in plain English with no jargon: how to pause a teammate, change a job, or hand off access. The intake form takes 15 minutes.",
  },
  {
    id: "home-faq-9",
    sortOrder: 8,
    question: "How will I know it's paying off?",
    answer:
      'You get a day-14 scorecard showing hours saved, tasks completed, what\'s working and what needs tuning. Hours saved are measured as tasks completed × minutes saved per task. So you see the number before the guarantee window is over, not a vague "it feels faster."',
  },
  {
    id: "home-faq-10",
    sortOrder: 9,
    question: "What if I need more than two AI teammates, or I'm not sure what I need yet?",
    answer:
      "For bigger or custom work, Roger starts with paid discovery that maps what to build (and what not to). Then you get a fixed statement of work with milestones, so you're not buying an open-ended project, and the accounts and code stay in your name. If you're not sure where to start, a focused call with Roger gives you 3–5 opportunities and a written summary within 24–48 hours.",
  },
];

export function homeFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
