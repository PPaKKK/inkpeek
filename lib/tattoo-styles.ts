// Tattoo style content for the spoke pages at /tattoo-styles/[slug].
//
// STYLE_INDEX  — lightweight name + tagline for every style (used by cards and
//                "related styles" links, even before a full page is written).
// STYLE_VISUAL — per-style icon + mood color (used on cards and page heroes).
// STYLE_DETAILS — full, card-based article content; a page is only generated
//                 for slugs present here.

import {
  PenLine,
  Type,
  PaintBucket,
  Anchor,
  Flower2,
  Waves,
  Shapes,
  Cross,
  Palette,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const STYLE_VISUAL: Record<string, { icon: LucideIcon; tint: string; fg: string }> = {
  'fine-line': { icon: PenLine, tint: '#f1f5f9', fg: '#64748b' },
  lettering: { icon: Type, tint: '#eef2ff', fg: '#6366f1' },
  blackwork: { icon: PaintBucket, tint: '#e5e7eb', fg: '#1f2937' },
  traditional: { icon: Anchor, tint: '#fee2e2', fg: '#dc2626' },
  'neo-traditional': { icon: Flower2, tint: '#f1ebfe', fg: '#7c3aed' },
  japanese: { icon: Waves, tint: '#ffe4e6', fg: '#e11d48' },
  geometric: { icon: Shapes, tint: '#e0f7fa', fg: '#0891b2' },
  chicano: { icon: Cross, tint: '#fef3c7', fg: '#92400e' },
  'new-school': { icon: Palette, tint: '#fce7f3', fg: '#db2777' },
};

export type StyleDetail = {
  slug: string;
  name: string;
  tagline: string;
  era: string;
  overview: string; // short prose intro, paragraphs separated by \n\n
  meters: { label: string; value: number; caption: string }[]; // 0-5 visual gauges
  facts: { label: string; value: string }[]; // a couple of text facts
  visual: { title: string; text: string }[]; // cards
  motifs: string[]; // chips
  placements: { area: string; note: string }[]; // cards
  aging: string; // short callout
  goodFor: string[];
  considerIf: string[];
  related: string[]; // slugs
};

export const STYLE_INDEX: Record<string, { name: string; tagline: string }> = {
  'fine-line': {
    name: 'Fine-line',
    tagline: 'Delicate, thin linework for clean, minimal designs that stay subtle.',
  },
  lettering: {
    name: 'Lettering',
    tagline: 'Words and phrases take center stage, shaped by fonts and script.',
  },
  blackwork: {
    name: 'Blackwork',
    tagline: 'Bold fields of solid black for high-contrast, striking pieces.',
  },
  traditional: {
    name: 'Traditional',
    tagline: 'Thick outlines and bright primary colors — the classic American look.',
  },
  'neo-traditional': {
    name: 'Neo-traditional',
    tagline: "Builds on traditional's bold lines with richer color, depth, and detail.",
  },
  japanese: {
    name: 'Japanese',
    tagline: 'Large, narrative pieces with koi, dragons, and waves from Japanese tradition.',
  },
  geometric: {
    name: 'Geometric',
    tagline: 'Precise shapes and symmetry built from clean geometric linework.',
  },
  chicano: {
    name: 'Chicano',
    tagline: 'Black-and-grey shading with religious and cultural motifs, rooted in Chicano culture.',
  },
  'new-school': {
    name: 'New School',
    tagline: 'Exaggerated shapes and vivid color, influenced by cartoons and graffiti.',
  },
};

export const STYLE_DETAILS: Record<string, StyleDetail> = {
  'fine-line': {
    slug: 'fine-line',
    name: 'Fine-line',
    tagline: 'Delicate, thin linework for clean, minimal designs that stay subtle.',
    era: 'Modern · popularized in the 2010s',
    overview:
      'Fine-line tattooing is built on thin, precise, single-pass lines — often drawn with a single needle. Instead of bold outlines and heavy fill, the whole design rides on delicate strokes, which makes it the go-to style for small, minimal pieces. It moved into the mainstream through the 2010s, carried by social media and a wave of artists specializing in tiny, elegant work.',
    meters: [
      { label: 'Boldness', value: 1, caption: 'Delicate' },
      { label: 'Color', value: 0, caption: 'Usually none' },
      { label: 'Detail', value: 4, caption: 'High' },
      { label: 'Shading', value: 1, caption: 'Minimal' },
      { label: 'Durability', value: 2, caption: 'Needs touch-ups' },
    ],
    facts: [
      { label: 'Best size', value: 'Small to medium' },
      { label: 'Best for', value: 'First & minimal tattoos' },
    ],
    visual: [
      {
        title: 'Single-needle lines',
        text: 'Thin, consistent strokes, often drawn with a single needle for maximum precision.',
      },
      {
        title: 'Minimal fill',
        text: 'Little to no solid black — the linework carries the whole design.',
      },
      {
        title: 'Soft or no shading',
        text: 'When shading appears at all, it stays light and subtle.',
      },
      {
        title: 'Negative space',
        text: 'Clean, uncluttered composition that lets the skin breathe.',
      },
    ],
    motifs: [
      'Small florals & botanicals',
      'Delicate script & dates',
      'Minimal symbols',
      'Fine line portraits',
      'Small animals',
      'Geometric outlines',
    ],
    placements: [
      { area: 'Inner forearm', note: 'Flat and low-friction — detail holds up well.' },
      { area: 'Wrist', note: 'Great for tiny, delicate pieces.' },
      { area: 'Ankle', note: 'Subtle and easy to cover.' },
      { area: 'Collarbone', note: 'Shows off fine, flowing lines.' },
      { area: 'Behind the ear', note: 'Small scale suits thin linework.' },
      { area: 'Upper arm', note: 'Roomy and stable for slightly larger pieces.' },
    ],
    aging:
      'Thin single-needle lines can soften, spread, or fade faster than bold work — especially on fingers, hands, feet, or with heavy sun exposure. Many fine-line pieces want a touch-up after a few years. A flat, low-friction placement and good sun protection help it last.',
    goodFor: [
      'You want something subtle and personal',
      'A first or small, meaningful tattoo',
      'A minimalist, understated aesthetic',
      'Delicate detail at a small scale',
    ],
    considerIf: [
      'You want bold, high-contrast impact',
      'The spot sees heavy friction or sun (hands, feet)',
      "You'd rather avoid future touch-ups",
      'You want it to read clearly from a distance',
    ],
    related: ['lettering', 'geometric', 'blackwork'],
  },
  lettering: {"slug":"lettering","name":"Lettering","tagline":"Words and phrases take center stage, shaped by fonts and script.","era":"Timeless · rooted in calligraphy & sign painting","overview":"Lettering tattooing puts text first — names, quotes, dates, and single words rendered through deliberate font and script choices. It draws on centuries of calligraphy, blackletter manuscripts, and hand-painted signage, and runs from flowing cursive script to bold gothic blackletter to clean fine-line type.\n\nBecause the design *is* the writing, legibility and letterform are everything: spacing, weight, and flow decide whether a piece reads cleanly for years or turns into an attractive blur.","meters":[{"label":"Boldness","value":3,"caption":"Varies widely"},{"label":"Color","value":1,"caption":"Usually black"},{"label":"Detail","value":3,"caption":"Moderate"},{"label":"Shading","value":2,"caption":"Light"},{"label":"Durability","value":3,"caption":"Depends on weight"}],"facts":[{"label":"Best size","value":"Small to medium"},{"label":"Best for","value":"Names, quotes & dates"}],"visual":[{"title":"Font-driven design","text":"The chosen typeface or script sets the entire mood, from elegant cursive to heavy gothic."},{"title":"Legibility first","text":"Letter spacing, weight, and flow are tuned so the words read clearly."},{"title":"Script & flourishes","text":"Flowing connectors, tails, and ornamental swashes give cursive work its movement."},{"title":"High contrast","text":"Mostly solid black on skin, with crisp edges and occasional light shading for depth."}],"motifs":["Names & initials","Meaningful quotes","Dates & roman numerals","Single power words","Song lyrics & verses","Blackletter & gothic script"],"placements":[{"area":"Forearm","note":"Long, flat canvas ideal for a line or phrase."},{"area":"Ribcage","note":"Follows the body's curve for vertical script."},{"area":"Collarbone","note":"Natural horizontal line suits a short phrase."},{"area":"Inner bicep","note":"Discreet spot for a name or word."},{"area":"Spine","note":"Vertical flow fits longer quotes."},{"area":"Side of finger","note":"Tiny words, though they fade fastest here."}],"aging":"Lettering ages by the rules of its weight and spacing: ornate scripts and tightly packed fine-line text are most at risk, since letters and gaps slowly close up and blur as ink spreads under the skin. Heavier, well-spaced fonts hold their shape far longer. Plan generous spacing, avoid hands and fingers for anything you want to keep crisp, and expect touch-ups on delicate work.","goodFor":["You want a name, word, or quote to be the focus","You love a specific font or calligraphy style","A meaningful phrase you want read clearly","Pairing text with another tattoo"],"considerIf":["You want imagery rather than words","You're drawn to very tiny, ornate script (it blurs)","The spot is a finger, hand, or high-friction area","You may change your mind about the wording"],"related":["fine-line","blackwork","traditional"]},
  blackwork: {"slug":"blackwork","name":"Blackwork","tagline":"Bold fields of solid black for high-contrast, striking pieces.","era":"Ancient roots · revived in modern tattooing","overview":"Blackwork uses large areas of solid black ink to build bold, high-contrast designs, often relying on negative space rather than color to create shape and depth. It spans a wide range, from ornamental and pattern-based work to bold graphic illustration and heavy fills.\n\nBecause it commits so much skin to solid saturation, blackwork reads clearly from a distance and tends to make a strong, deliberate statement.","meters":[{"label":"Boldness","value":5,"caption":"Very high"},{"label":"Color","value":0,"caption":"Usually none"},{"label":"Detail","value":3,"caption":"Varies"},{"label":"Shading","value":2,"caption":"Mostly solid"},{"label":"Durability","value":5,"caption":"Ages very well"}],"facts":[{"label":"Best size","value":"Medium to large"},{"label":"Best for","value":"Bold, high-contrast pieces"}],"visual":[{"title":"Solid black fields","text":"Large areas are packed with dense, even black saturation."},{"title":"Strong contrast","text":"Heavy black plays against bare skin for striking impact."},{"title":"Negative space","text":"Unshaded skin becomes part of the design, defining shapes and detail."},{"title":"Ornamental patterns","text":"Repeating motifs and geometry are common in pattern-based blackwork."}],"motifs":["Ornamental patterns","Bold graphic illustration","Geometric shapes","Blackout & heavy fills","Dotwork mandalas","Botanical silhouettes"],"placements":[{"area":"Outer forearm","note":"Broad, flat canvas that showcases solid fields well."},{"area":"Upper arm","note":"Roomy and stable for larger ornamental work."},{"area":"Calf","note":"Good muscle coverage for bold, saturated pieces."},{"area":"Back","note":"Large area suits sweeping pattern or blackout work."},{"area":"Thigh","note":"Plenty of space for detailed or heavy designs."},{"area":"Chest","note":"Strong surface for graphic, high-contrast compositions."}],"aging":"Solid black is one of the most durable tattoo styles and tends to hold up better than color or fine detail over time, though large saturated areas may need a touch-up to keep their edges crisp. Be aware that heavy black is very difficult to cover up with another tattoo and is among the hardest work to remove with laser, so it's a serious long-term commitment. Choose the design carefully before committing the skin.","goodFor":["You want bold, high-contrast impact","A design that reads clearly from a distance","Long-lasting work that ages well","Ornamental, geometric, or graphic styles"],"considerIf":["You might want to cover or remove it later","You prefer color or soft, subtle detail","You're sensitive to longer, heavier sessions","You want a small, delicate piece"],"related":["geometric","traditional","fine-line"]},
  traditional: {"slug":"traditional","name":"Traditional","tagline":"Thick outlines and bright primary colors — the classic American look.","era":"Early 1900s · American sailor & Sailor Jerry roots","overview":"American Traditional, also called old-school, is the foundational Western tattoo style that grew out of early-1900s sailor and Americana culture. It is defined by thick black outlines, a limited palette of bright primary colors, and a set of iconic, instantly readable motifs.\n\nBecause it relies on bold lines and solid fill rather than fine detail, it is one of the most durable styles and holds up exceptionally well over decades.","meters":[{"label":"Boldness","value":5,"caption":"Very bold"},{"label":"Color","value":4,"caption":"Bright primaries"},{"label":"Detail","value":2,"caption":"Simplified"},{"label":"Shading","value":2,"caption":"Minimal"},{"label":"Durability","value":5,"caption":"Ages beautifully"}],"facts":[{"label":"Best size","value":"Medium to large"},{"label":"Best for","value":"Bold, long-lasting pieces"}],"visual":[{"title":"Thick black outlines","text":"Heavy, confident linework defines every shape and keeps the design readable for years."},{"title":"Limited bright palette","text":"A small set of saturated colors — usually red, yellow, green, and blue — applied in solid blocks."},{"title":"Minimal shading","text":"Shading is sparse and simple, often just basic black gradients rather than soft rendering."},{"title":"Iconic motifs","text":"A well-worn vocabulary of classic imagery, drawn in a flat, graphic, instantly recognizable way."}],"motifs":["Anchors & ships","Swallows & eagles","Roses & daggers","Pin-up girls","Hearts & banners","Panthers & snakes"],"placements":[{"area":"Upper arm","note":"Classic spot with room for a bold piece."},{"area":"Forearm","note":"Flat and highly visible."},{"area":"Chest","note":"Suits large symmetrical designs."},{"area":"Calf","note":"Stable surface that ages well."},{"area":"Thigh","note":"Plenty of space for color and fill."},{"area":"Back","note":"Room for larger compositions."}],"aging":"Traditional tattoos are among the best-aging of any style. The thick outlines and solid color blocks stay legible for decades, and even as colors soften the bold structure keeps the design clear. It is the go-to choice when longevity is the priority.","goodFor":["You want a tattoo that lasts decades","You like bold, high-contrast designs","You're drawn to classic Americana imagery","You want strong impact at a distance"],"considerIf":["You prefer fine, delicate detail","You want subtle or realistic shading","You'd rather have a muted palette","You want a small, minimal piece"],"related":["neo-traditional","blackwork","japanese"]},
  'neo-traditional': {"slug":"neo-traditional","name":"Neo-traditional","tagline":"Builds on traditional's bold lines with richer color, depth, and detail.","era":"Modern · evolved from American Traditional in the late 20th century","overview":"Neo-traditional tattooing grew out of American Traditional, keeping its bold, confident outlines while adding varied line weights, a wider and more saturated palette, and greater sense of dimension.\n\nThe result is illustrative and ornate, with layered shading, decorative framing, and refined detail. It reads clearly from a distance yet rewards a closer look.","meters":[{"label":"Boldness","value":4,"caption":"Strong outlines"},{"label":"Color","value":4,"caption":"Rich & varied"},{"label":"Detail","value":4,"caption":"Ornate"},{"label":"Shading","value":4,"caption":"Layered depth"},{"label":"Durability","value":4,"caption":"Ages well"}],"facts":[{"label":"Best size","value":"Medium to large"},{"label":"Best for","value":"Statement & illustrative pieces"}],"visual":[{"title":"Bold but varied lines","text":"Solid outlines carry over from traditional, now with shifting line weights that add depth and hierarchy."},{"title":"Saturated palette","text":"A broad, vivid color range with smooth gradients and richer tones than classic traditional."},{"title":"Dimensional shading","text":"Layered shading and highlights give subjects volume and a more illustrative, painted feel."},{"title":"Decorative framing","text":"Ornamental borders, art-nouveau curves, and detailed backgrounds frame the main subject."}],"motifs":["Stylized animals","Portraits & busts","Florals & botanicals","Art-nouveau framing","Daggers & objects","Ornate decorative elements"],"placements":[{"area":"Outer arm","note":"Room for detail."},{"area":"Thigh","note":"Large canvas."},{"area":"Calf","note":"Vertical compositions."},{"area":"Back","note":"Big ornate pieces."},{"area":"Chest","note":"Bold, framed subjects."},{"area":"Forearm","note":"Visible statement."}],"aging":"Solid outlines and saturated color hold up well over the years, keeping the piece legible as fine detail softens. Heavier shading and bold structure mean it ages more gracefully than thinner styles, though vivid colors may need occasional refreshing.","goodFor":["Bold, illustrative pieces","Rich color & depth","Statement tattoos","Long-term durability"],"considerIf":["Want minimal or subtle","Prefer small scale","Limited budget or time","Like flat single-pass line"],"related":["traditional","japanese","new-school"]},
  japanese: {"slug":"japanese","name":"Japanese","tagline":"Large, narrative pieces with koi, dragons, and waves from Japanese tradition.","era":"Traditional · Edo-period roots (1600s), still practiced today","overview":"Japanese tattooing, known as Irezumi, is a centuries-old tradition rooted in the woodblock prints and folklore of the Edo period. It favors large, unified compositions that flow with the body, pairing bold outlines and rich color with signature background elements like water, clouds, and wind bars.\n\nEach motif carries meaning drawn from Japanese mythology and nature, so a well-built piece reads as a single narrative rather than a collection of separate images.","meters":[{"label":"Boldness","value":5,"caption":"Very bold"},{"label":"Color","value":4,"caption":"Rich and varied"},{"label":"Detail","value":4,"caption":"High"},{"label":"Shading","value":4,"caption":"Strong gradients"},{"label":"Durability","value":5,"caption":"Ages very well"}],"facts":[{"label":"Best size","value":"Large to full body"},{"label":"Best for","value":"Sleeves & back pieces"}],"visual":[{"title":"Bold outlines","text":"Strong, confident linework defines each subject and holds the design together over time."},{"title":"Rich color and shading","text":"Saturated reds, greens, and blues with smooth gradients give depth and movement."},{"title":"Background elements","text":"Wind bars, water, clouds, and wind tie separate motifs into one cohesive scene."},{"title":"Body-flowing layout","text":"Compositions are planned around muscle and limb so the piece moves naturally with the body."}],"motifs":["Koi fish","Dragons","Tigers","Foo dogs","Hannya masks","Cherry blossoms and peonies"],"placements":[{"area":"Back","note":"Room for a full narrative."},{"area":"Full sleeve","note":"Flows arm to wrist."},{"area":"Chest panel","note":"Frames central subjects."},{"area":"Thigh","note":"Large, smooth canvas."},{"area":"Ribs","note":"Extends body suits."},{"area":"Calf","note":"Standalone or part of a leg piece."}],"aging":"Bold outlines and saturated color hold up unusually well, keeping Japanese pieces legible for decades. The large scale and strong contrast mean designs stay clear from a distance, though long sun exposure can still fade color over many years.","goodFor":["Large-scale work","Bold, lasting pieces","Symbolic storytelling","Cohesive full sleeves"],"considerIf":["Want something small","Limited budget or time","Prefer minimal color","Unsure about commitment"],"related":["traditional","neo-traditional","blackwork"]},
  geometric: {"slug":"geometric","name":"Geometric","tagline":"Precise shapes and symmetry built from clean geometric linework.","era":"Modern · grew with sacred-geometry and dotwork trends","overview":"Geometric tattooing builds designs from precise lines, repeating shapes, and symmetry. It draws heavily on sacred-geometry forms like mandalas and tessellations, and is often paired with dotwork or stippling for shading.\n\nThe style is closely related to blackwork, and can be done as clean linework alone or with stippled fills that add depth and contrast.","meters":[{"label":"Boldness","value":3,"caption":"Structured"},{"label":"Color","value":1,"caption":"Mostly black"},{"label":"Detail","value":4,"caption":"High"},{"label":"Shading","value":3,"caption":"Often dotwork"},{"label":"Durability","value":3,"caption":"Lines must hold"}],"facts":[{"label":"Best size","value":"Medium to large"},{"label":"Best for","value":"Symmetry & pattern lovers"}],"visual":[{"title":"Precise linework","text":"Straight lines and clean curves define every form, so accuracy is everything."},{"title":"Symmetry","text":"Designs mirror and repeat around a center, demanding careful placement and flow."},{"title":"Sacred geometry","text":"Mandalas, polygons, and tessellations form the visual backbone of the style."},{"title":"Dotwork shading","text":"Stippled dots build gradients and contrast without solid fills."}],"motifs":["Mandalas","Polygons","Tessellations","Linework","Optical patterns","Animals"],"placements":[{"area":"Forearm","note":"Flows with the limb."},{"area":"Upper arm","note":"Room for mandalas."},{"area":"Chest","note":"Symmetry frames it."},{"area":"Back","note":"Large patterns fit."},{"area":"Thigh","note":"Big flat canvas."},{"area":"Calf","note":"Repeating shapes."}],"aging":"Crisp lines and symmetry can reveal small imperfections as skin shifts over the years. Thin geometric lines may blur, and dotwork can soften, so placement and line weight matter. Larger, well-spaced work tends to hold its structure best.","goodFor":["Symmetry","Pattern work","Clean structure","Dotwork shading"],"considerIf":["Want color","Loose, organic looks","Very small scale","Avoid touch-ups"],"related":["blackwork","fine-line","japanese"]},
  chicano: {"slug":"chicano","name":"Chicano","tagline":"Black-and-grey shading with religious and cultural motifs, rooted in Chicano culture.","era":"Mid-to-late 20th century · Southern California","overview":"Chicano tattooing grew out of Mexican-American communities in mid-to-late 20th-century Southern California, with deep roots in lowrider and prison culture. It is defined by soft black-and-grey shading and fine single-needle work that carries religious imagery, fine script, and portraits.\n\nThe style is closely tied to identity, faith, and remembrance, and its motifs carry real cultural and spiritual meaning.","meters":[{"label":"Boldness","value":2,"caption":"Soft contrast"},{"label":"Color","value":0,"caption":"Black-and-grey"},{"label":"Detail","value":5,"caption":"Very high"},{"label":"Shading","value":5,"caption":"Smooth gradients"},{"label":"Durability","value":3,"caption":"Holds with care"}],"facts":[{"label":"Best size","value":"Medium to large"},{"label":"Best for","value":"Portraits & meaningful pieces"}],"visual":[{"title":"Black-and-grey shading","text":"Diluted black builds soft, smooth gradients with no color."},{"title":"Single-needle detail","text":"Fine lines render faces, lettering, and delicate texture."},{"title":"Religious imagery","text":"The Virgin Mary, praying hands, and rosaries appear throughout."},{"title":"Fine script","text":"Flowing lettering carries names, dates, and meaningful words."}],"motifs":["Virgin Mary","Praying hands","Roses","Script lettering","Lowriders","Smile-now-cry-later masks"],"placements":[{"area":"Forearm","note":"Room for portraits."},{"area":"Upper arm","note":"Sleeves and panels."},{"area":"Chest","note":"Religious centerpieces."},{"area":"Back","note":"Large scenes."},{"area":"Hand","note":"Script and rosaries."},{"area":"Neck","note":"Lettering and small motifs."}],"aging":"Soft grey gradients can lighten over the years, and the most delicate single-needle detail may fade first. Solid technique and sun protection help the shading hold, though large pieces benefit from occasional touch-ups.","goodFor":["Portraits","Meaningful tributes","Black-and-grey shading","Fine detail"],"considerIf":["Bold color","Simple flat designs","Very small scale","Minimal shading"],"related":["fine-line","lettering","blackwork"]},
  'new-school': {"slug":"new-school","name":"New School","tagline":"Exaggerated shapes and vivid color, influenced by cartoons and graffiti.","era":"Modern · emerged in the late 1980s–1990s","overview":"New school tattooing takes its cues from cartoons, comics, and graffiti, leaning into exaggerated proportions and a playful, energetic feel. Bold outlines frame highly saturated, vivid color, often pushing subjects into caricature.\n\nThe look is loud and eye-catching by design, trading realism for personality and motion.","meters":[{"label":"Boldness","value":5,"caption":"Very high"},{"label":"Color","value":5,"caption":"Vivid & saturated"},{"label":"Detail","value":4,"caption":"High"},{"label":"Shading","value":3,"caption":"Moderate"},{"label":"Durability","value":4,"caption":"Strong outlines"}],"facts":[{"label":"Best size","value":"Medium to large"},{"label":"Best for","value":"Bold, playful statement pieces"}],"visual":[{"title":"Bold outlines","text":"Thick, confident lines define every shape and hold the piece together over time."},{"title":"Vivid color","text":"Super-saturated, high-contrast color does much of the work and drives the energy."},{"title":"Exaggerated proportions","text":"Subjects are stretched, warped, and caricatured for a cartoon-like effect."},{"title":"Graffiti & comic influence","text":"Drips, bursts, and animation cues borrow directly from street art and comics."}],"motifs":["Cartoon characters","Caricatures","Animals","Pop-culture","Exaggerated objects","Comic lettering"],"placements":[{"area":"Outer forearm","note":"Showcases color."},{"area":"Upper arm","note":"Room for scenes."},{"area":"Calf","note":"Large canvas."},{"area":"Thigh","note":"Big, detailed pieces."},{"area":"Back","note":"Full compositions."},{"area":"Shoulder","note":"Bold focal point."}],"aging":"Bold outlines help new school pieces hold their structure as they age. Bright, heavily saturated colors can fade faster than darker tones, and the cartoonish, trend-driven look may date stylistically over time.","goodFor":["Bold color","Playful subjects","Statement pieces","Cartoon & comic fans"],"considerIf":["Subtle look","Color longevity","Timeless style","Small scale"],"related":["traditional","neo-traditional","japanese"]},
};

export function getStyleDetail(slug: string): StyleDetail | undefined {
  return STYLE_DETAILS[slug];
}

export function getBuiltStyleSlugs(): string[] {
  return Object.keys(STYLE_DETAILS);
}
