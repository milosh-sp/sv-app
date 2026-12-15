import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { motion } from "motion/react";

import { templates } from "@/dialogs/resume/template/data";

type LayoutConcept = {
  id: string;
  focus: string;
  title: string;
  description: string;
  imageUrl: string;
};

const getLayoutConcepts = (): LayoutConcept[] => [
  {
    id: "northline",
    focus: t`Proof-first`,
    title: t`Northline`,
    description: t`A short summary up top, then verified skills down the middle. Good for readers who skim.`,
    imageUrl: templates.bronzor.imageUrl,
  },
  {
    id: "relay",
    focus: t`Dense`,
    title: t`Relay`,
    description: t`Endorsements and dates in one compact row, with little decoration.`,
    imageUrl: templates.chikorita.imageUrl,
  },
  {
    id: "arc",
    focus: t`Timeline`,
    title: t`Arc`,
    description: t`Your career in order, milestone by milestone. Works well when your experience shows clear progression.`,
    imageUrl: templates.rhyhorn.imageUrl,
  },
  {
    id: "cluster",
    focus: t`Skill clusters`,
    title: t`Cluster`,
    description: t`Skills grouped by area with small labels, so your range shows without a long bullet list.`,
    imageUrl: templates.azurill.imageUrl,
  },
  {
    id: "ledger",
    focus: t`Two-pane`,
    title: t`Ledger`,
    description: t`Who you are on one side, the verified evidence on the other.`,
    imageUrl: templates.ditgar.imageUrl,
  },
  {
    id: "pulse",
    focus: t`Compact`,
    title: t`Pulse`,
    description: t`Tight spacing that still reads well on a phone.`,
    imageUrl: templates.kakuna.imageUrl,
  },
];

function LayoutPreview({ imageUrl, title }: { imageUrl: string; title: string }) {
  return (
    <div className="relative mb-4 aspect-4/3 overflow-hidden rounded-xl bg-muted ring-1 ring-border/40">
      <img
        src={imageUrl}
        alt={title}
        className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        loading="lazy"
        decoding="async"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </div>
  );
}

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  },
};

type LayoutCardProps = {
  concept: LayoutConcept;
};

function LayoutCard({ concept }: LayoutCardProps) {
  return (
    <motion.article
      variants={staggerItem}
      className="group flex flex-col rounded-2xl bg-card p-5 shadow-sm ring-1 ring-border/30 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-md md:p-6"
    >
      <LayoutPreview imageUrl={concept.imageUrl} title={concept.title} />
      <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{concept.focus}</p>
      <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{concept.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{concept.description}</p>
    </motion.article>
  );
}

export function Templates() {
  const layouts = getLayoutConcepts();

  return (
    <section id="templates" className="p-4 md:p-8 xl:py-8">
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={{ willChange: "transform, opacity" }}
      >
        <h2 className="text-2xl font-semibold tracking-tight md:text-4xl xl:text-5xl">
          <Trans>Pick a layout for your CV2.0</Trans>
        </h2>

        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          <Trans>
            These are real exports from the builder. Each one puts your verified skills where a hiring manager looks
            first.
          </Trans>
        </p>
      </motion.div>

      <motion.div
        className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        style={{ willChange: "opacity" }}
      >
        {layouts.map((concept) => (
          <LayoutCard key={concept.id} concept={concept} />
        ))}
      </motion.div>
    </section>
  );
}
