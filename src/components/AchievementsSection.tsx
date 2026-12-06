import React, { useState } from 'react';
import { BeltCarousel } from './BeltCarousel';
import { ImageLightbox } from './ImageLightbox';
import { achievements, proofImages } from '../data/achievements';
import type { Achievement, ProofImage } from '../data/achievements';

/** Fixed-width achievement card. Every element below is driven by the data file,
 *  so a new achievement only needs a new object in `achievements.ts`.
 *  The card stretches to the tallest card in the row (no h-full, which would
 *  make its height depend on the row it is sizing). */
const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => (
  <article className="flex w-[85vw] max-w-[340px] shrink-0 flex-col rounded-lg border border-outline-variant bg-surface-container-high p-6 transition-colors duration-300 hover:border-primary">
    <div className="mb-6 flex min-h-28 items-center justify-center rounded bg-[#0C0A0B] p-4">
      <img
        src={achievement.logo}
        alt={`${achievement.title} logo`}
        width={240}
        height={112}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-auto max-h-20 w-auto max-w-full object-contain"
      />
    </div>
    <h3 className="mb-4 font-heading text-[20px] font-medium leading-snug text-on-surface">{achievement.title}</h3>
    <p className="font-body text-[15px] md:text-base leading-[1.6] text-[#D8D3D0]">{achievement.description}</p>
    <p className="mt-auto pt-6 font-body text-[13px] uppercase leading-[1.6] tracking-[0.08em] text-secondary">
      {achievement.caption}
    </p>
  </article>
);

/** Proof thumbnail. Certificates are shown whole on a dark backdrop; team photos
 *  fill the same height with the focus biased towards the faces. */
const ProofFrame: React.FC<{
  image: ProofImage;
  index: number;
  isCopy: boolean;
  onOpen: (index: number) => void;
}> = ({ image, index, isCopy, onOpen }) => {
  const isCertificate = image.kind === 'certificate';
  const useContain = isCertificate || image.fit === 'contain';
  const hasCustomBg = Boolean(image.bgColor);

  const imgStyle: React.CSSProperties | undefined = hasCustomBg
    ? {
        maskImage: 'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%)',
      }
    : useContain
      ? undefined
      : { objectPosition: image.objectPosition ?? 'center 30%' };

  return (
    <button
      type="button"
      tabIndex={isCopy ? -1 : undefined}
      onClick={() => onOpen(index)}
      aria-label={`View full size: ${image.alt}`}
      className={`block h-[260px] w-[85vw] shrink-0 cursor-zoom-in overflow-hidden rounded-lg border border-outline-variant bg-[#0C0A0B] transition-colors duration-300 hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
        isCertificate ? 'max-w-[420px]' : 'max-w-[360px]'
      }`}
    >
      <span
        className={`block h-full w-full ${hasCustomBg ? '' : 'bg-[#0C0A0B]'} ${isCertificate ? 'p-3' : ''}`}
        style={image.bgColor ? { backgroundColor: image.bgColor } : undefined}
      >
        <img
          src={image.src}
          alt={image.alt}
          width={isCertificate ? 420 : 360}
          height={260}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={`h-full w-full ${useContain ? 'object-contain object-center' : 'object-cover'}`}
          style={imgStyle}
        />
      </span>
    </button>
  );
};

export const AchievementsSection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section
      className="py-12 lg:py-stack-lg px-5 sm:px-6 lg:px-10"
      aria-labelledby="achievements-heading"
    >
      <div className="mx-auto max-w-[1280px]">
        <h2 id="achievements-heading" className="mb-stack-md font-headline-lg text-headline-lg text-on-background">
          Achievements
        </h2>

        <BeltCarousel
          items={achievements}
          label="Achievements"
          itemLabel="achievement"
          speed={35}
          getKey={(achievement) => achievement.id}
          renderItem={(achievement) => <AchievementCard achievement={achievement} />}
        />

        <div className="mt-10 md:mt-12">
          <BeltCarousel
            items={proofImages}
            label="Certificates and team photos"
            itemLabel="image"
            speed={20}
            direction="right"
            showArrows={false}
            fadeClass="w-10"
            getKey={(image) => image.id}
            renderItem={(image, { isCopy, index }) => (
              <ProofFrame image={image} index={index} isCopy={isCopy} onOpen={setLightboxIndex} />
            )}
          />
        </div>
      </div>

      <ImageLightbox
        images={proofImages.map(({ src, alt }) => ({ src, alt }))}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};
