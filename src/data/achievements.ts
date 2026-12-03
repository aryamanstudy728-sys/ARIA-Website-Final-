/** Single source of truth for the Achievements section on Trust & Recognition.
 *
 *  Adding an achievement means adding one object here and dropping the images
 *  into /public/images/recognition (logo) and /public/images/gallery (proof).
 *  The section renders entirely from this array — no layout changes needed. */

/** How a proof image must be framed.
 *  - `certificate`: never cropped (object-fit: contain on a dark backdrop)
 *  - `team`: cropped to fill the frame, keeping faces in view (object-fit: cover) */
export type ProofKind = 'certificate' | 'team';

export interface Achievement {
  id: string;
  /** Logo image path, shown inside a fixed-height frame with object-fit: contain */
  logo: string;
  title: string;
  description: string;
  /** Pinned to the bottom of the card, on a shared baseline */
  caption: string;
  /** Optional certificate scan or team photo shown in the proof row */
  proofImage?: string;
  /** Meaningful alt text — required whenever proofImage is set */
  proofAlt?: string;
  /** Framing for the proof image. Defaults to `certificate`. */
  proofKind?: ProofKind;
}

export const achievements: Achievement[] = [
  {
    id: 'hackhazards-26',
    logo: '/images/recognition/hackhazards-logo.png',
    title: 'Global Rank 6–25 — HACKHAZARDS ‘26',
    description:
      'ARIA, built by team Kasukabe Defence Group, placed among the top 25 teams — the top 1% of builders — at HACKHAZARDS ‘26, an international hackathon hosted by the NAMESPACE community with 51+ countries, 31,000+ builders, and 2,600+ projects competing.',
    caption: 'Organized by NAMESPACE',
    proofImage: '/images/gallery/event-1.png',
    proofAlt:
      'HACKHAZARDS ‘26 Certificate of Achievement awarded to Durgesh Sharma of team Kasukabe Defence Group for a Global Rank of 6–25, shown beside the NAMESPACE announcement post',
    proofKind: 'certificate',
  },
  {
    id: 'code-capital-coffee',
    logo: '/images/recognition/code-capital-logo.png',
    title: 'Top 100 Nationally — Code Capital and Coffee Buildathon',
    description:
      'ARIA ranked in the top 100 out of 3,000+ participants in a national buildathon hosted by Code Capital and Coffee.',
    caption: 'Hosted by Code Capital and Coffee',
    proofImage: '/images/gallery/event-2.png',
    proofAlt:
      'Think for Bharat 1.0 Certificate of Achievement from Code Capital and Coffee, presented to Durgesh Sharma for a place in the Top 100',
    proofKind: 'certificate',
  },
  {
    id: 'aic-muj-pre-incubation',
    logo: '/images/recognition/aic-muj-logo.png',
    title: 'Selected for Pre-Incubation — AIC-MUJ',
    description:
      'ARIA was selected for the Pre-Incubation Program at AIC-MUJ (Atal Incubation Centre, Manipal University Jaipur). Originally developed as a hackathon project, the team is now working with AIC-MUJ to test, refine, and scale the idea into a viable, real-world solution.',
    caption: 'Atal Incubation Centre, Manipal University Jaipur',
    proofImage: '/images/gallery/event-3.png',
    proofAlt: 'ARIA team members holding the AIC-MUJ pre-incubation selection certificate',
    proofKind: 'team',
  },
];

/** Proof images flattened out of the achievements, ready for the proof belt. */
export interface ProofImage {
  id: string;
  src: string;
  alt: string;
  kind: ProofKind;
}

export const proofImages: ProofImage[] = achievements.flatMap((achievement) =>
  achievement.proofImage && achievement.proofAlt
    ? [
        {
          id: `${achievement.id}-proof`,
          src: achievement.proofImage,
          alt: achievement.proofAlt,
          kind: achievement.proofKind ?? 'certificate',
        },
      ]
    : [],
);
