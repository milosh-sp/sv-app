import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import {
  BrainIcon,
  CompassIcon,
  EyeSlashIcon,
  type Icon,
  QrCodeIcon,
  SealCheckIcon,
  TargetIcon,
} from "@phosphor-icons/react";
import { motion } from "motion/react";
import { useMemo } from "react";

type Feature = {
  id: string;
  icon: Icon;
  title: string;
  description: string;
};

type FeatureCardProps = Feature;

const getFeatures = (): Feature[] => [
  {
    id: "verified-skills",
    icon: SealCheckIcon,
    title: t`Get interviewed once`,
    description: t`Prove what you can do one time. The badge stays on your CV2.0, so you don't repeat the same technical screen for every company.`,
  },
  {
    id: "bias-free-review",
    icon: EyeSlashIcon,
    title: t`Judged on the work`,
    description: t`Reviewers don't see your name, background, or where you live. They only see what you submitted.`,
  },
  {
    id: "passive-discovery",
    icon: TargetIcon,
    title: t`Get found instead of applying`,
    description: t`When your verified skills match a role, the company reaches out to you.`,
  },
  {
    id: "personality-fit",
    icon: BrainIcon,
    title: t`More than a skill list`,
    description: t`Your CV2.0 also shows how you work: how you communicate, collaborate, and make decisions.`,
  },
  {
    id: "share-anywhere",
    icon: QrCodeIcon,
    title: t`One link, always current`,
    description: t`Share a link or QR code on job boards, LinkedIn, or in an email. It always shows your latest verified skills, so there's no old PDF to keep updating.`,
  },
  {
    id: "growth-feedback",
    icon: CompassIcon,
    title: t`Feedback you can use`,
    description: t`Every review comes with notes from the reviewer, whether you pass or not.`,
  },
];

function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <motion.div
      className="group relative flex min-h-48 flex-col gap-4 overflow-hidden rounded-xl bg-card p-6 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-md"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -2, scale: 1.005 }}
      whileTap={{ scale: 0.995 }}
      style={{ willChange: "transform, opacity" }}
    >
      {/* Hover gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Icon */}
      <div aria-hidden="true" className="relative">
        <div className="inline-flex rounded-lg bg-primary/5 p-2.5 text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
          <Icon size={24} weight="thin" />
        </div>
      </div>

      {/* Content */}
      <div className="relative flex flex-col gap-y-1.5">
        <h3 className="text-base font-semibold tracking-tight transition-colors group-hover:text-primary">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </motion.div>
  );
}

export function Features() {
  const features = useMemo(() => getFeatures(), []);

  return (
    <section id="features">
      {/* Header */}
      <motion.div
        className="space-y-4 p-4 md:p-8 xl:py-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        style={{ willChange: "transform, opacity" }}
      >
        <h2 className="text-2xl font-semibold tracking-tight md:text-4xl xl:text-5xl">
          <Trans>Why join Skill Verdict</Trans>
        </h2>

        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          <Trans>
            A vetted profile you own. Companies hiring remotely can find you, and you can stop filling in application
            forms.
          </Trans>
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.id} {...feature} />
        ))}
      </div>
    </section>
  );
}
