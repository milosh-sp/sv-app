import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import {
  CheckCircleIcon,
  type Icon,
  IdentificationCardIcon,
  SealCheckIcon,
  UserCircleCheckIcon,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";

type Step = {
  id: string;
  number: string;
  icon: Icon;
  title: string;
  description: string;
};

const getSteps = (): Step[] => [
  {
    id: "profile",
    number: "01",
    icon: IdentificationCardIcon,
    title: t`Upload your CV`,
    description: t`We turn it into your CV2.0 in seconds. It's a live page you own and can share anywhere.`,
  },
  {
    id: "prepare",
    number: "02",
    icon: CheckCircleIcon,
    title: t`Choose what to verify`,
    description: t`Pick the skills you want checked first and choose a reviewer. You can add more later.`,
  },
  {
    id: "verify",
    number: "03",
    icon: UserCircleCheckIcon,
    title: t`Do the work`,
    description: t`You get a practical task, submit it, and talk it through with a senior reviewer.`,
  },
  {
    id: "verdict",
    number: "04",
    icon: SealCheckIcon,
    title: t`Get your verdict`,
    description: t`Pass, and the skill gets a verified badge on your CV2.0. You decide whether it shows.`,
  },
];

type StepCardProps = {
  step: Step;
  index: number;
};

function StepCard({ step, index }: StepCardProps) {
  const Icon = step.icon;

  return (
    <motion.div
      className="group relative flex flex-col gap-4 rounded-xl bg-card p-6 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-md"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: "easeOut" }}
      style={{ willChange: "transform, opacity" }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm font-medium tracking-widest text-muted-foreground">{step.number}</span>
        <div
          aria-hidden="true"
          className="inline-flex rounded-lg bg-primary/5 p-2.5 text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary"
        >
          <Icon size={24} weight="thin" />
        </div>
      </div>

      <div className="flex flex-col gap-y-1.5">
        <h3 className="text-base font-semibold tracking-tight transition-colors group-hover:text-primary">
          {step.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
      </div>
    </motion.div>
  );
}

export function HowItWorks() {
  const steps = getSteps();

  return (
    <section id="how-it-works">
      <motion.div
        className="space-y-4 p-4 md:p-8 xl:py-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        style={{ willChange: "transform, opacity" }}
      >
        <h2 className="text-2xl font-semibold tracking-tight md:text-4xl xl:text-5xl">
          <Trans>How it works</Trans>
        </h2>

        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          <Trans>
            Upload your CV, pick what you want checked, and do a real piece of work with a senior engineer. That's the
            whole process.
          </Trans>
        </p>
      </motion.div>

      <div className="xs:grid-cols-2 grid grid-cols-1 gap-6 xl:grid-cols-4">
        {steps.map((step, index) => (
          <StepCard key={step.id} step={step} index={index} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Button
          size="lg"
          nativeButton={false}
          className="px-6"
          render={
            <Link to="/dashboard">
              <Trans>Get started</Trans>
            </Link>
          }
        />
      </div>
    </section>
  );
}
