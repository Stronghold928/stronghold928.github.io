import type { ImageMetadata } from 'astro';

/**
 * The six design styles behind /design/ and /design/[style]/.
 *
 * Copy, paint colors and hex values come from the Stronghold style guides, the
 * same PDFs we email to people who request one. If a guide changes, change it
 * here too or the page and the guide will disagree.
 *
 * Every `rooms` caption is also the photo's alt text and its quiz answer, so it
 * has to describe what is actually in the picture.
 */

export type StyleId =
  | 'coastal'
  | 'european'
  | 'mountain'
  | 'organic'
  | 'scandinavian'
  | 'transitional';

export type RoomId =
  | 'exterior'
  | 'livingroom'
  | 'kitchen'
  | 'bathroom'
  | 'bedroom'
  | 'powder'
  | 'laundry'
  | 'pantry'
  | 'mudroom';

export interface PaletteColor {
  role: string;
  name: string;
  code: string;
  hex: string;
  use: string;
}

export interface DesignStyle {
  id: StyleId;
  name: string;
  tagline: string;
  description: string;
  fits: string[];
  watchOut: string;
  palette: PaletteColor[];
  dna: { title: string; body: string }[];
  specify: string[];
  skip: string[];
  altitude: { title: string; body: string }[];
  /** The rooms every style must have are the quiz rooms; the rest are optional. */
  rooms: Partial<Record<RoomId, string>>;
  guidePages: number;
}

export const roomLabels: Record<RoomId, string> = {
  exterior: 'Exterior',
  livingroom: 'Living Room',
  kitchen: 'Kitchen',
  bathroom: 'Primary Bath',
  bedroom: 'Bedroom',
  powder: 'Powder Bath',
  laundry: 'Laundry',
  pantry: 'Pantry',
  mudroom: 'Mudroom',
};

export const designStyles: DesignStyle[] = [
  {
    id: 'coastal',
    name: 'Coastal',
    tagline: 'Plaster, limestone, white oak, and soft light.',
    description:
      'Coastal here means the warm, California-born version of modern: creamy plaster, limestone, white oak, and big openings that let light do the work. The luxury is in the materials and the restraint, so fewer, better surfaces run continuously through the house.',
    fits: [
      'You want clean but warm, and you react badly to gray',
      'You are planning a full remodel where the architecture can carry the design',
      'Your home has good natural light and room for big openings',
    ],
    watchOut:
      'This is the most architecture-dependent style of the six. Before we recommend it, we look at your openings, your ceilings, and whether the flooring can run continuously.',
    palette: [
      { role: 'White', name: 'Greek Villa', code: 'SW 7551', hex: '#F0ECE2', use: 'Ceilings, trim, doors, most walls' },
      { role: 'Neutral', name: 'Mushroom', code: 'Sherwin-Williams', hex: '#B3A595', use: 'Walls and painted cabinets' },
      { role: 'Contrast', name: 'Cast Iron', code: 'SW 6202', hex: '#64645A', use: 'An island, a den, a laundry' },
      { role: 'Accent', name: 'Foxhall Green', code: 'SW 9184', hex: '#454B40', use: "A butler's pantry or front door" },
      { role: 'Accent', name: 'Studio Clay', code: 'SW 9172', hex: '#958D7F', use: 'Bedrooms, a mudroom, built-ins' },
    ],
    dna: [
      { title: 'Natural materials create the luxury', body: 'Wood, limestone, plaster, handmade tile, and linen are the foundation of the house. They look better with use.' },
      { title: 'Architecture comes first', body: 'Large openings, plaster fireplaces, and recessed range alcoves set the character before any furniture arrives.' },
      { title: 'Repetition creates harmony', body: 'The same materials and colors repeat through the house instead of a new finish in every room.' },
      { title: 'Contrast stays soft', body: 'Warm white next to oak, plaster next to limestone. Dark accents come in small, planned doses.' },
    ],
    specify: [
      'White oak or walnut with clean detailing',
      'Limestone, travertine, plaster, handmade tile',
      'Honed, matte, or textured finishes',
      'Large-format flooring with few transitions',
      'Plaster range hoods and stone ledges',
    ],
    skip: [
      'Cool whites and blue-gray palettes',
      'Busy marble or polished surfaces',
      'High-gloss or lacquered cabinets',
      'Heavy trim and ornate millwork',
      'Oversized farmhouse details',
    ],
    altitude: [
      { title: 'Lean warmer', body: 'Pure whites can look cold against snow light. Greek Villa and Mushroom are already warm enough to hold up.' },
      { title: 'Protect the pale oak', body: 'Floors near south and west glass shift color. We use low-E glass with strong UV blocking and an oil finish that can be refreshed in spots.' },
      { title: 'Cure plaster slowly', body: 'Lime plaster likes humidity and our air has very little. We mist it, cure it on site, and avoid the coldest weeks.' },
    ],
    rooms: {
      exterior: 'Smooth plaster, stone, and warm wood doors at dusk',
      livingroom: 'Tall plaster fireplace, oak beams, glass on both sides',
      kitchen: 'Dark walnut, a stone hood, and a curved island',
      bathroom: 'Steel-framed wet room, stone floor, freestanding tub',
      bedroom: 'Plaster walls, low fireplace, two curved chairs',
      powder: 'Sage walls, arched mirror, floating oak vanity',
      laundry: 'White oak cabinets, open shelves, dark beams',
      pantry: 'Reeded walnut coffee bar with open shelving',
    },
    guidePages: 31,
  },
  {
    id: 'european',
    name: 'European',
    tagline: 'Arches, plaster, unlacquered brass. A home with soul.',
    description:
      'European is about tone more than trend. Arched openings, plaster hoods, antique-inspired lighting, and brass that earns its patina make a new room feel like it has been there a while. The style can go moody or light, and the best homes do both.',
    fits: [
      'You want a house that feels like it has history',
      'You like patina more than perfection',
      'You are comfortable with brass that changes over time',
    ],
    watchOut:
      'Arches, plaster, and zellige tile cost more in labor than in material. We price the framing and plaster work honestly up front so the style does not surprise you later.',
    palette: [
      { role: 'White', name: 'White Dove', code: 'BM OC-17', hex: '#EFECE1', use: 'Walls at half strength, trim at full' },
      { role: 'Neutral', name: 'Stone Hearth', code: 'BM 984', hex: '#C6BEAD', use: 'Cabinets, a laundry, a mudroom' },
      { role: 'Contrast', name: 'Durango', code: 'Benjamin Moore', hex: '#8A7B68', use: 'Built-ins or an island' },
      { role: 'Accent', name: 'Copley Gray', code: 'BM HC-104', hex: '#918A78', use: 'A bedroom or study' },
      { role: 'Accent', name: 'Kendall Charcoal', code: 'BM HC-166', hex: '#686661', use: 'A powder bath, a door, an island' },
    ],
    dna: [
      { title: 'Tone is everything', body: 'Warm, layered, and collected. Every finish should add to that feeling.' },
      { title: 'Arches create continuity', body: 'Arched walkways, arched built-ins, brass, and warm stone repeat from room to room.' },
      { title: 'Hard finishes carry character', body: 'Zellige, checkered floors, leathered stone, and herringbone are the charm of the house.' },
      { title: 'Could it have been here 50 years ago?', body: 'Pick finishes that would belong in an old European home, then build them with clean modern lines.' },
    ],
    specify: [
      'White Dove at half strength on walls',
      'Unlacquered brass, repeated through the house',
      'Arched walkways, doorways, and built-ins',
      'Plaster or limewash hoods and walls',
      'Zellige, checkered floors, antique-inspired tile',
    ],
    skip: [
      'Stark whites and cool blue-grays',
      'Modern or industrial fixtures',
      'Heavy molding and ornate detail',
      'High-gloss counters or polished stone',
      'Orange or red-toned stains',
    ],
    altitude: [
      { title: 'Brass ages faster here', body: 'Dry air, strong sun, and hard water speed up the patina. That is the point of the style, but expect it.' },
      { title: 'Arches need real headers', body: 'An arch in a bearing wall needs a properly sized header above it. We frame the arch below that.' },
      { title: 'Heavy roofs meet snow load', body: 'Slate-look and concrete tile have to be engineered with our snow. Charcoal standing seam is the lighter alternative.' },
    ],
    rooms: {
      exterior: 'White stucco, slate-toned roof, black steel-look windows',
      livingroom: 'Oak built-ins, brass chandelier, landscape over the mantel',
      kitchen: 'Arched range alcove, medium oak island, white pendants',
      bathroom: 'Freestanding tub, honed marble, soft plaster walls',
      bedroom: 'Arched window, plaster fireplace, brass ring light',
      powder: 'Fluted black marble sink on brass legs, gilt mirror',
      laundry: 'Warm painted cabinets, veined marble, open shelves',
      pantry: 'Oak cabinets and a steel-framed glass door',
    },
    guidePages: 31,
  },
  {
    id: 'mountain',
    name: 'Mountain',
    tagline: 'Wood, stone, plaster, and black metal in honest proportion.',
    description:
      'A modern house built from the things you see on the drive home: timber, stone, dark bark, snow, and long views. Warm wood sets the tone, stone gives weight, and plaster keeps it calm. It skips the lodge clichés and still belongs in the pines.',
    fits: [
      'Your home has a view, a slope, or a forest lot',
      'You own an older cabin and want it modern without going rustic',
      'You like warmth and texture but hate clutter',
    ],
    watchOut:
      'This style reaches outside. Siding, stone, windows, and roof are part of the look, so we scope the exterior with you at the start.',
    palette: [
      { role: 'White', name: 'Alabaster', code: 'SW 7008', hex: '#EDEAE0', use: 'Walls, ceilings, trim, doors' },
      { role: 'Neutral', name: 'Loggia', code: 'SW 7506', hex: '#C4B7A5', use: 'Walls and painted cabinets' },
      { role: 'Contrast', name: 'Cast Iron', code: 'SW 6202', hex: '#64645A', use: 'Laundry shiplap, a den, an island' },
      { role: 'Accent', name: 'Black Fox', code: 'SW 7020', hex: '#4F4842', use: 'Office cabinets, interior doors' },
      { role: 'Accent', name: 'Griffin', code: 'SW 7026', hex: '#6F6459', use: 'A mudroom or bedroom accent wall' },
    ],
    dna: [
      { title: 'Natural materials are the foundation', body: 'Visible grain, soft stone variation, hand-applied finishes. Skip anything that looks printed or plastic.' },
      { title: 'Clean lines keep it modern', body: 'Simple forms, flush transitions, minimal trim, and big openings let the materials lead.' },
      { title: 'Layer the wood on purpose', body: 'Use a few related tones in a planned order: floors mid, cabinets light, beams deep.' },
      { title: 'Contrast is grounded', body: 'Deep colors sit next to warm whites and mid-tone wood. Think charcoal and oak.' },
    ],
    specify: [
      'Rift-sawn oak in a medium natural tone',
      'Natural stone with subtle movement',
      'Honed, leathered, or matte finishes',
      'Wide plank floors in a warm matte finish',
      'Black and brass metals, each used on purpose',
    ],
    skip: [
      'Cool grays, stark whites, blue palettes',
      'Stone with dramatic veining',
      'High-gloss counters and shiny cabinets',
      'Ornate cabinetry and heavy trim',
      'Cold chrome and harsh industrial finishes',
    ],
    altitude: [
      { title: 'Sun works on wood', body: 'Exterior wood needs a UV-rated finish and upkeep, usually every two to four years on the sunny sides.' },
      { title: 'Dark siding runs hot', body: 'A near-black body absorbs far more heat. We pick paint and siding rated for dark colors so it moves and ages properly.' },
      { title: 'The mudroom is a working room', body: 'Snow, mud, and cinders come through six months a year. Plan slip-rated tile, a heated floor, and closed storage.' },
    ],
    rooms: {
      exterior: 'Black metal roof, stone chimney, mountains behind',
      livingroom: 'Wood stacked by the fire, oak shelves, forest views',
      kitchen: 'Oak hood to the ceiling, black pendants, beams',
      bathroom: 'Black stone counter, wood walls, tub by the window',
      bedroom: 'Reclaimed wood wall, exposed beams, mountain view',
      powder: 'Rust plaster walls, stone counter, round mirror',
      laundry: 'Deep green shiplap and a window onto the snow',
      pantry: 'Olive cabinets, dark counters, farmhouse sink',
    },
    guidePages: 33,
  },
  {
    id: 'organic',
    name: 'Organic',
    tagline: 'Light oak, honed stone, and clean lines.',
    description:
      'Natural materials make it warm and restraint makes it modern. Oak shows up everywhere: cabinets, ceilings, shelves, floors, and stair rails. Contrast is used on purpose, like a black faucet, a dark powder bath, or one moody wall.',
    fits: [
      'You want warm and modern without much risk',
      'You love oak and stone, and you do not like gray',
      'You are fixing up a home to sell or rent and need broad appeal',
    ],
    watchOut:
      'Because it is popular, it can look builder grade when the oak and stone are cheap. We put the money where the oak tone and the counters show.',
    palette: [
      { role: 'White', name: 'Alabaster', code: 'SW 7008', hex: '#EDEAE0', use: 'Walls, ceilings, trim' },
      { role: 'Neutral', name: 'Revere Pewter', code: 'BM HC-172', hex: '#CCC5B6', use: 'A bedroom, a secondary bath' },
      { role: 'Contrast', name: 'Rainy Afternoon', code: 'BM 1575', hex: '#6C6E62', use: 'An island or built-ins' },
      { role: 'Accent', name: 'Duxbury Gray', code: 'BM HC-163', hex: '#C3BEB0', use: 'Halls and bedrooms' },
      { role: 'Accent', name: 'Kendall Charcoal', code: 'BM HC-166', hex: '#686661', use: 'A powder bath, a door, a laundry' },
    ],
    dna: [
      { title: 'Natural materials are non-negotiable', body: 'Light oak, quartzite, limestone, linen, and clay. Every finish should look like it came from nature.' },
      { title: 'Clean lines create the modern half', body: 'Flush trim, slim shaker or reeded cabinets, and flat profiles.' },
      { title: 'Warmth comes from oak', body: 'Rift-sawn oak in cabinets, paneling, shelves, floors, and the stair. Use it generously.' },
      { title: 'Texture does the heavy lifting', body: 'Leathered stone, reeded wood, plaster, and linen keep a quiet palette from feeling flat.' },
    ],
    specify: [
      'Rift-sawn oak, light to medium natural tone',
      'Creamy whites and soft earthy neutrals',
      'Quartzite or quartz with subtle movement',
      'Slim shaker or reeded cabinet profiles',
      'Linen, wool, stone, clay, and wood',
    ],
    skip: [
      'Dark or orange-toned wood',
      'Cool grays, stark whites, blue palettes',
      'Busy stone with heavy veining',
      'High-gloss counters or cabinets',
      'Trendy statement fixtures',
    ],
    altitude: [
      { title: 'Light oak ambers in the sun', body: 'Oak near big south and west windows shifts color. Low-E glass and an oil finish you can refresh keep it even.' },
      { title: 'Wide planks move', body: 'Our winters are very dry. We use engineered flooring, acclimate it on site, and leave expansion gaps.' },
      { title: 'Build for wildfire', body: 'Noncombustible siding near grade, ember-resistant vents, and a Class A roof belong in the plan.' },
    ],
    rooms: {
      exterior: 'Light stone, black roof, tall windows under the gable',
      livingroom: 'Stacked stone fireplace, beams, arched built-ins',
      kitchen: 'Light oak, white stone island, black glass cabinet',
      bathroom: 'Glass shower, wood-look tile, floating oak vanity',
      bedroom: 'Wood ceiling, white stone fireplace, linen bedding',
      powder: 'Dark reeded tile, white counter, soft sconce',
      laundry: 'Navy cabinets, oak shelves, big window',
      pantry: 'Near-black cabinets over a checkered floor',
    },
    guidePages: 30,
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    tagline: 'Light oak, warm whites, and nothing extra.',
    description:
      'The goal is a home that feels calm the moment you walk in. Permanent materials stay simple: plaster or limewash walls, matte stone, slim cabinets, and light oak. Warmth comes from what you layer in later, like textiles, rugs, and ceramics.',
    fits: [
      'You feel buried in decisions and want calm',
      'Your home gets good natural light',
      'You have a tighter budget and still want a finished, designed look',
    ],
    watchOut:
      'Light is a requirement. In a dark or north-facing house this style goes cold and flat, so we will suggest warming the palette or looking at a different style.',
    palette: [
      { role: 'White', name: 'White Dove', code: 'BM OC-17', hex: '#EFECE1', use: 'Ceilings, trim, doors, most walls' },
      { role: 'Neutral', name: 'Natural Cream', code: 'BM OC-14', hex: '#EBE4D4', use: 'Warmer walls, painted cabinets' },
      { role: 'Contrast', name: 'Vintage Vogue', code: 'BM 2120-50', hex: '#B3AC9B', use: 'A pantry or an island' },
      { role: 'Accent', name: 'Antique Pewter', code: 'Benjamin Moore', hex: '#8E8C7F', use: 'A study or mudroom' },
      { role: 'Accent', name: 'Iron Mountain', code: 'BM 2134-30', hex: '#4F4C48', use: 'Doors, an island, a laundry' },
    ],
    dna: [
      { title: 'Simplicity is the foundation', body: 'Nothing overly detailed, heavy, or busy. The calm is the design.' },
      { title: 'Hard finishes are minimal', body: 'Large-format tile over patterns, plaster over bold contrast, matte stone with little movement.' },
      { title: 'Warmth comes from layering', body: 'Comfort comes from textiles, rugs, and organic shapes instead of cabinet detail.' },
      { title: 'Repeat a few finishes', body: 'One wood tone, one stone, one metal, carried through the house.' },
    ],
    specify: [
      'Natural light oak, pine, or birch',
      'Warm whites, soft beiges, pale taupes',
      'Large-format tile with minimal grout lines',
      'Matte stone, plaster, or limewash walls',
      'Linen, wool, and natural fiber textiles',
    ],
    skip: [
      'Dark walnut, espresso, orange-toned wood',
      'Stark cool whites or bold accent walls',
      'Small patterned tile or busy veining',
      'Ornate cabinetry with heavy molding',
      'Statement chandeliers and harsh light',
    ],
    altitude: [
      { title: 'It was made for snow', body: 'Snowy winters, bright sun, and a love of wood. Our sunny days make the light palette glow even in January.' },
      { title: 'Soften the snow glare', body: 'Snow bounces cold light into a white room. White Dove and Natural Cream keep it soft.' },
      { title: 'Protect pale floors', body: 'Light floors show cinders and snow melt. Put tile at every entry and build a real mudroom if you can.' },
    ],
    rooms: {
      exterior: 'White walls, a wood-clad gable, black metal roof',
      livingroom: 'White plaster, raw beams, low linen sofas',
      kitchen: 'Flat-front oak, plain plaster hood, morning light',
      bathroom: 'Skylight, wide oak floor, stone vanity top',
      bedroom: 'Low oak platform bed, plaster, sheer curtains',
      powder: 'Carved stone bowl on an oak vanity, dark plaster',
      laundry: 'Light oak shelves, woven baskets, stone backsplash',
      mudroom: 'Oak bench and pegs over a slate floor',
    },
    guidePages: 31,
  },
  {
    id: 'transitional',
    name: 'Transitional',
    tagline: 'Classic bones, modern edges, confident contrast.',
    description:
      'Transitional keeps the comfort of a traditional house and gives it clean lines. Soft White Dove walls set the background. Then a black hood, a charcoal fireplace, or Wrought Iron cabinetry brings the contrast that defines the style.',
    fits: [
      'You want more impact than Organic',
      'You have a traditional house that needs a modern update',
      'You are not sure whether you want warm or cool',
    ],
    watchOut:
      'Contrast done badly is noise. The dark element has to be a planned move that repeats, so we map every dark moment before anything gets ordered.',
    palette: [
      { role: 'White', name: 'White Dove', code: 'BM OC-17', hex: '#EFECE1', use: 'Walls at half strength, trim at full' },
      { role: 'Neutral', name: 'Pale Oak', code: 'BM OC-20', hex: '#DCD5C8', use: 'Walls, cabinets, a mudroom' },
      { role: 'Contrast', name: 'Wrought Iron', code: 'BM 2124-10', hex: '#4B4D4D', use: 'Cabinetry, a fireplace, doors' },
      { role: 'Accent', name: 'Ocean Floor', code: 'Benjamin Moore', hex: '#4F5D5E', use: 'A mudroom or a study' },
      { role: 'Accent', name: 'Dark Olive', code: 'BM 2140-30', hex: '#66655A', use: 'Moody cabinets or a den' },
    ],
    dna: [
      { title: 'Walk the line with confidence', body: 'Pair the warmth of traditional design with clean, modern lines. Commit to both halves.' },
      { title: 'Contrast is the defining move', body: 'Dark cabinetry against soft walls, black windows, a charcoal fireplace. Use it boldly and repeat it.' },
      { title: 'Clean lines run throughout', body: 'Simple cabinets, proportional details, and flush trim keep it modern.' },
      { title: 'The palette works in both directions', body: 'Go lighter with Pale Oak and natural wood, or moodier with Wrought Iron and Ocean Floor.' },
    ],
    specify: [
      'White Dove at half strength on walls',
      'Mid-toned wood floors in a matte finish',
      'Wrought Iron cabinets, charcoal accents',
      'Classic tile layouts with refined grout',
      'Simple fixtures in black, nickel, or brass',
    ],
    skip: [
      'Rustic or heavily distressed wood',
      'All-white or all-gray rooms',
      'Orange or red-toned stains',
      'Ornate cabinetry and molding',
      'Metals mixed without intention',
    ],
    altitude: [
      { title: 'It suits older Flagstaff homes', body: 'We check for asbestos and lead before demo in older houses, as required.' },
      { title: 'Dark paint shows the sun', body: 'Dark surfaces near big windows fade and show dust. A scrubbable sheen and UV-blocking glass help.' },
      { title: 'Painted joints crack in dry air', body: 'Paneling and painted cabinets open at the seams. We caulk before paint and recommend a humidifier.' },
    ],
    rooms: {
      exterior: 'White siding, wood-wrapped entry, tall black windows',
      livingroom: 'Black stone fireplace, lit shelves, soft white walls',
      kitchen: 'Black hood, waterfall stone island, globe pendants',
      bathroom: 'Double oak vanity, brass mirrors, stacked white tile',
      bedroom: 'Charcoal fireplace, marble above, black windows',
      powder: 'Black tile walls, walnut vanity, brass mirror',
      laundry: 'Soft gray cabinets, brass pulls, marble-look floor',
      pantry: 'Oak cabinets, glossy tile, patterned floor',
    },
    guidePages: 31,
  },
];

/** One quiz question per room. Every style needs a photo and caption for each. */
export const quizRooms: { room: RoomId; question: string }[] = [
  { room: 'exterior', question: 'Which exterior speaks to you?' },
  { room: 'livingroom', question: 'Which living room feels like home?' },
  { room: 'kitchen', question: 'Which kitchen would you cook in?' },
  { room: 'bathroom', question: 'Which bathroom do you love?' },
  { room: 'bedroom', question: 'Which bedroom would you wake up in?' },
  { room: 'powder', question: 'Which powder bath would you show off?' },
  { room: 'laundry', question: 'Which laundry room fits you?' },
];

const images = import.meta.glob<{ default: ImageMetadata }>(
  ['../assets/design/*/*.webp', '!../assets/design/*/cover.webp'],
  { eager: true }
);

/** Fails the build on a missing photo rather than shipping a broken image. */
export function styleImage(style: StyleId, name: RoomId | 'guide'): ImageMetadata {
  const mod = images[`../assets/design/${style}/${name}.webp`];
  if (!mod) throw new Error(`Missing design image: ${style}/${name}.webp`);
  return mod.default;
}

export function roomCaption(style: DesignStyle, room: RoomId): string {
  const caption = style.rooms[room];
  if (!caption) throw new Error(`Missing ${room} caption for ${style.id}`);
  return caption;
}

export const stylePath = (id: StyleId) => `/design/${id}/`;
