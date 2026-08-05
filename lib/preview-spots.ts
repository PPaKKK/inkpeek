// Data for the per-body-part preview landing pages (/preview/[spot]).
// Pain notes are excerpted from the tattoo-pain guide — keep them in sync.

export type PreviewSpot = {
  slug: string;
  name: string;
  /** e.g. "on your forearm" — used in sentences */
  inSentence: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  intro: string;
  photoTips: string[];
  pain: { level: string; note: string };
  /** Style slugs (keys of STYLE_INDEX) that suit this area, with a short reason. */
  styles: { slug: string; reason: string }[];
  faq: { q: string; a: string }[];
};

export const PREVIEW_SPOTS: Record<string, PreviewSpot> = {
  forearm: {
    slug: 'forearm',
    name: 'Forearm',
    inSentence: 'on your forearm',
    metaTitle: 'Forearm Tattoo Preview — See It on Your Arm First | inkPEEK',
    metaDescription:
      'Preview a tattoo on your own forearm before you commit. Upload your design and a photo of your arm — inkPEEK wraps it to your skin so you can judge size and placement. Free, no sign-up.',
    image: '/examples/ex-forearm.jpg',
    imageAlt: 'Tattoo preview on a forearm made with inkPEEK',
    intro:
      'The forearm is one of the most popular spots for a tattoo — visible when you want it to be, easy to cover when you don’t, and a relatively flat canvas that suits everything from a first small piece to a half sleeve. That visibility is exactly why placement and size are worth testing first: you’ll see this tattoo every day.',
    photoTips: [
      'Rest your arm on a table or hold it steady in front of you — a blurry photo means a blurry preview.',
      'Frame roughly from elbow to wrist so the design has room, with the side you want tattooed (outer or inner) facing the camera.',
      'Use even, indirect light — a window works well. Strong overhead light casts shadows that can distort how the design blends.',
      'Fill most of the frame with your forearm; the more skin detail in the photo, the more realistic the wrap.',
    ],
    pain: {
      level: 'Lower',
      note: 'The outer forearm is generally easy to sit through — plenty of muscle and few tender spots. The inner side is a touch more sensitive.',
    },
    styles: [
      { slug: 'fine-line', reason: 'delicate linework reads clearly on the flat outer forearm' },
      { slug: 'lettering', reason: 'the vertical run from elbow to wrist suits script and phrases' },
      { slug: 'blackwork', reason: 'bold black shapes wrap strikingly around the arm' },
    ],
    faq: [
      {
        q: 'Will the preview show the real size of the tattoo?',
        a: 'The design is scaled relative to your arm in the photo, so you can judge proportions accurately — try a few sizes and compare screenshots before you settle.',
      },
      {
        q: 'Inner or outer forearm — can I preview both?',
        a: 'Yes. Take one photo of each side and run the preview twice. The inner forearm is slightly more sensitive to tattoo, so comparing both is worth it.',
      },
      {
        q: 'Can I preview a half sleeve?',
        a: 'You can place multiple designs in one preview session — upload several cutouts and arrange them together in the editor to sketch a sleeve concept.',
      },
    ],
  },

  shoulder: {
    slug: 'shoulder',
    name: 'Shoulder',
    inSentence: 'on your shoulder',
    metaTitle: 'Shoulder Tattoo Preview — See It on Your Skin First | inkPEEK',
    metaDescription:
      'Preview a tattoo on your own shoulder before you commit. inkPEEK reads the curve of your shoulder and wraps the design to it — judge size and placement on the real shape. Free, no sign-up.',
    image: '/examples/ex-shoulder.jpg',
    imageAlt: 'Tattoo preview on a shoulder made with inkPEEK',
    intro:
      'The shoulder is a classic placement — a broad, rounded canvas that flatters bold designs and hides easily under a sleeve. But that roundness is exactly what makes it hard to judge from a flat drawing: a design that looks right on paper can warp over the curve. Because inkPEEK reads the depth of your photo and wraps the design to the shape, the shoulder is where a preview earns its keep.',
    photoTips: [
      'Shoot at a slight angle (about 45°) rather than straight on — it captures the roundness the preview wraps around.',
      'Keep the whole shoulder cap in frame, from collarbone to upper arm.',
      'Bare the area completely; straps or sleeves cut into the canvas and confuse the crop.',
      'Ask someone to take the photo if you can — selfies of your own shoulder tend to distort the angle.',
    ],
    pain: {
      level: 'Moderate',
      note: 'The shoulder and upper back are manageable for most people — it gets tougher closer to the shoulder blade.',
    },
    styles: [
      { slug: 'traditional', reason: 'the classic bold-outline look was practically made for the shoulder cap' },
      { slug: 'japanese', reason: 'large narrative pieces flow naturally from shoulder toward chest or arm' },
      { slug: 'neo-traditional', reason: 'rich color and depth fill the rounded area well' },
    ],
    faq: [
      {
        q: 'Will the design look distorted over the curve?',
        a: 'That’s the point of previewing here — inkPEEK wraps the design to the curve in your photo, so what you see is how it sits on the rounded shape, not a flat sticker.',
      },
      {
        q: 'Shoulder cap only, or down the arm too?',
        a: 'Both work. Frame your photo to include however far you’re considering — many shoulder pieces extend into the upper arm, and you can test both extents in the editor.',
      },
    ],
  },

  back: {
    slug: 'back',
    name: 'Back',
    inSentence: 'on your back',
    metaTitle: 'Back Tattoo Preview — See It on Your Skin First | inkPEEK',
    metaDescription:
      'Preview a tattoo on your own back before you commit. Upload your design and a photo — inkPEEK maps it to your back so you can judge scale on the body’s largest canvas. Free, no sign-up.',
    image: '/examples/ex-back.jpg',
    imageAlt: 'Tattoo preview on a back made with inkPEEK',
    intro:
      'The back is the largest canvas on the body — home to full-back pieces, spine work, and everything in between. It’s also the one spot you can never see directly, which makes committing to a design there a real leap of faith. A preview closes that gap: you finally get to look at your own back with the design in place, at true scale.',
    photoTips: [
      'Have someone else take the photo — mirror shots and awkward reach-around selfies warp the perspective.',
      'Stand straight with relaxed shoulders; a twisted posture changes where the design appears to sit.',
      'Capture the whole back if you’re exploring, or just the target area (upper back, spine, lower back) if you’ve narrowed it down.',
      'Soft, even light from the front of the photographer avoids the harsh shadows a ceiling light throws across the back.',
    ],
    pain: {
      level: 'Moderate to higher',
      note: 'The upper back is manageable, but pain climbs along the spine and near the shoulder blades where skin sits close to bone.',
    },
    styles: [
      { slug: 'japanese', reason: 'the traditional home of large narrative back pieces' },
      { slug: 'blackwork', reason: 'large black fields make full use of the space' },
      { slug: 'geometric', reason: 'symmetry reads beautifully across the spine' },
    ],
    faq: [
      {
        q: 'How big can I go in the preview?',
        a: 'As big as your photo allows — if the whole back is in frame, you can scale the design to a full-back piece and judge it at true proportion.',
      },
      {
        q: 'Does posture in the photo matter?',
        a: 'Yes. Stand the way you normally stand — the preview maps the design to the photo, so an arched or twisted pose will show the design in a position it won’t actually sit in.',
      },
    ],
  },

  thigh: {
    slug: 'thigh',
    name: 'Thigh',
    inSentence: 'on your thigh',
    metaTitle: 'Thigh Tattoo Preview — See It on Your Skin First | inkPEEK',
    metaDescription:
      'Preview a tattoo on your own thigh before you commit. Upload your design and a photo — inkPEEK wraps it to your leg so you can judge size and placement. Free, no sign-up.',
    image: '/examples/ex-thigh.jpg',
    imageAlt: 'Tattoo preview on a thigh made with inkPEEK',
    intro:
      'The thigh is a favorite for good reason: it’s a broad, cushioned canvas that takes large, detailed pieces beautifully, and it stays completely private under everyday clothes. The outer thigh in particular is one of the most comfortable places to sit for a tattoo — which makes it a natural pick for a first large piece. Size is the thing to get right, and that’s what a preview is for.',
    photoTips: [
      'Stand or sit the way you’d normally be seen — the design shifts with the muscle, so preview in a natural pose.',
      'Turn the surface you want tattooed (outer or front thigh) squarely toward the camera.',
      'Frame from hip to knee so you can judge how far the design should run.',
      'Natural daylight flatters skin texture and gives the most realistic blend.',
    ],
    pain: {
      level: 'Lower',
      note: 'The outer thigh is broad and cushioned — one of the easier areas to sit through, and great for large pieces.',
    },
    styles: [
      { slug: 'fine-line', reason: 'delicate pieces sit elegantly on the front and outer thigh' },
      { slug: 'neo-traditional', reason: 'the space rewards rich, detailed color work' },
      { slug: 'chicano', reason: 'smooth black-and-grey shading suits the broad surface' },
    ],
    faq: [
      {
        q: 'Should I take the photo standing or sitting?',
        a: 'Preview both if you can. The thigh changes shape between standing and sitting, and a design that works in one pose can crease in the other — two photos take two minutes.',
      },
      {
        q: 'Is the thigh a good spot for a first tattoo?',
        a: 'It’s one of the most forgiving — lower pain, lots of room, and easy to keep private. Preview a few sizes to find one you’re confident in.',
      },
    ],
  },
};

export const PREVIEW_SPOT_SLUGS = Object.keys(PREVIEW_SPOTS);

// Guides about using the preview tool itself (they live under
// /preview/guides/*). Shown on the home page, the preview hub, and the
// guides index. `icon` is a lucide icon name resolved by the consumer.
export const PREVIEW_GUIDES = [
  {
    href: '/preview/guides/tattoo-size',
    icon: 'ruler' as const,
    title: 'How to Choose Your Tattoo Size',
    blurb:
      'Preview the same design at three sizes, compare screenshots, and convert the winner into real-world centimeters.',
  },
  {
    href: '/preview/guides/show-your-artist',
    icon: 'message' as const,
    title: 'How to Show Your Tattoo Artist Exactly What You Want',
    blurb:
      'Replace "about this big, right here" with a preview on your own body — what to bring to the consultation and how to hand it over.',
  },
  {
    href: '/preview/guides/placement-comparison',
    icon: 'compare' as const,
    title: 'Same Tattoo, Different Placement',
    blurb:
      'Preview one design across several spots on your own photos, then use four questions to break the tie.',
  },
  {
    href: '/preview/guides/realistic-blending',
    icon: 'blend' as const,
    title: 'Why It Looks Inked, Not Stickered',
    blurb:
      'How the blend feature follows your skin’s light — with an interactive demo of the A·B·C·D handles and the settings we recommend.',
  },
];
