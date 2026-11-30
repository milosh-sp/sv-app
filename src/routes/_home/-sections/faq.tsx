import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { motion } from "motion/react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

type FAQItemData = {
  question: string;
  answer: React.ReactNode;
};

const getFaqItems = (): FAQItemData[] => [
  {
    question: t`Can I use my CV2.0 anywhere?`,
    answer: t`Yes. It's a live page you own. Share the link or QR code on job boards, LinkedIn, or in an email, and it always shows your latest verified skills.`,
  },
  {
    question: t`Do companies find me, or do I have to apply?`,
    answer: t`Companies find you. When your verified skills match a role they're hiring for, they can contact you directly.`,
  },
  {
    question: t`How long does verification take?`,
    answer: t`Most reviews take 1 to 3 days, depending on the skill and when a reviewer is free.`,
  },
  {
    question: t`Is the review fair?`,
    answer: t`Reviewers assess your work without seeing your name, employer, or background. If you think a result is wrong, contact us and we'll look into it.`,
  },
  {
    question: t`Who can see my work and results?`,
    answer: t`Only your assigned reviewer sees what you submit. You choose which verified skills appear on your public CV2.0.`,
  },
  {
    question: t`Can I add skills later?`,
    answer: t`Yes. Add skills or ask for another review whenever you like. Your CV2.0 changes as your career does.`,
  },
  {
    question: t`Can I become a reviewer?`,
    answer: t`Yes. Experienced engineers can apply to review candidates and get paid for each completed assessment.`,
  },
];

export function FAQ() {
  const faqItems = getFaqItems();

  return (
    <section
      id="frequently-asked-questions"
      className="mx-auto flex w-full max-w-4xl flex-col gap-y-6 p-4 md:p-8 xl:py-8"
    >
      <motion.h2
        className="text-center text-2xl font-semibold tracking-tight md:text-4xl xl:text-5xl"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        style={{ willChange: "transform, opacity" }}
      >
        <Trans>Questions candidates ask</Trans>
      </motion.h2>

      <motion.div
        className="mx-auto w-full max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.08 }}
        style={{ willChange: "transform, opacity" }}
      >
        <Accordion multiple className="space-y-4">
          {faqItems.map((item, index) => (
            <FAQItemComponent key={item.question} item={item} index={index} />
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}

type FAQItemComponentProps = {
  item: FAQItemData;
  index: number;
};

function FAQItemComponent({ item, index }: FAQItemComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.24, delay: Math.min(0.16, index * 0.03) }}
      style={{ willChange: "transform, opacity" }}
    >
      <AccordionItem value={item.question} className="group rounded-xl bg-card px-5 shadow-sm">
        <AccordionTrigger className="py-5 text-base hover:no-underline">{item.question}</AccordionTrigger>
        <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">{item.answer}</AccordionContent>
      </AccordionItem>
    </motion.div>
  );
}
