import { useState } from "react";
import { olympians } from "@/content/olympians";
import { olympianIcons } from "@/content/olympianIcons";
import { Column } from "@/components/temple/Column";
import { Modal } from "@/components/ui/Modal";
import { GodEffect } from "@/components/atmosphere/GodEffect";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MeanderDivider } from "@/components/ui/MeanderDivider";

export default function Temple() {
  const [openId, setOpenId] = useState<string | null>(null);
  const god = olympians.find((o) => o.id === openId) ?? null;
  const GodIcon = god ? olympianIcons[god.id] : null;

  return (
    <section id="olympians" aria-label="The Olympians" className="relative bg-aegean-night py-28 sm:py-36">
      <div className="content-band">
        <SectionHeading
          label="III. The Olympians"
          title="The Temple of the Twelve"
          description="They do not carry the story on their shoulders. They lean against it, quietly, from the columns at its edges."
        />
      </div>

      <div className="scrollbar-hide mt-20 overflow-x-auto">
        <div className="flex w-max items-end gap-8 px-[8vw] pb-6 sm:gap-12">
          {olympians.map((deity) => (
            <Column
              key={deity.id}
              name={deity.name}
              Icon={olympianIcons[deity.id]}
              onClick={() => setOpenId(deity.id)}
            />
          ))}
        </div>
      </div>

      <Modal open={!!god} onClose={() => setOpenId(null)} labelledBy="olympian-name">
        {god && GodIcon && (
          <div className="texture-marble relative overflow-hidden rounded-sm p-8 sm:p-12">
            <GodEffect effect={god.effect} />
            <div className="relative z-[2] flex flex-col items-center text-center">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-bronze/50 bg-aegean-night/90 text-olympian-gold shadow-[0_0_30px_rgba(201,162,74,0.3)]">
                <GodIcon size={40} strokeWidth={1.3} />
              </div>
              <h3 id="olympian-name" className="font-display text-4xl text-aegean-night sm:text-5xl">
                {god.name}
              </h3>
              <p className="font-serif mt-2 text-lg text-bronze italic">{god.epithet}</p>
              <MeanderDivider className="my-6" />
            </div>

            <div className="relative z-[2] grid gap-8 text-left sm:grid-cols-2">
              <div className="flex flex-col gap-4">
                <Detail label="Domain" value={god.domain} />
                <Detail label="Sacred Animal" value={god.sacredAnimal} />
                <Detail label="Symbols" value={god.symbols.join(" · ")} />
                <Detail label="Powers" value={god.powers} />
              </div>
              <div className="flex flex-col gap-4">
                <Detail label="Personality" value={god.personality} />
                <Detail label="With Odysseus" value={god.relationshipWithOdysseus} />
              </div>
            </div>

            <div className="relative z-[2] mt-8 border-t border-bronze/30 pt-6">
              <span className="font-label text-xs tracking-[0.2em] text-bronze uppercase">
                Influence During the Odyssey
              </span>
              <p className="font-body text-aegean-night/85 mt-3 text-base leading-relaxed sm:text-lg">
                {god.influenceDuringOdyssey}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="font-label text-[0.65rem] tracking-[0.2em] text-bronze uppercase">{label}</span>
      <p className="font-body text-aegean-night/85 mt-1 text-base leading-relaxed">{value}</p>
    </div>
  );
}
