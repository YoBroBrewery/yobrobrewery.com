export const SITE_INFO = {
  name: 'Yo Bro Brewery',
  shortName: 'Yo Bro',
  tagline: 'Small-Batch Craft Beer, Dialed by Science',
  description:
    'Yo Bro Brewery is an independent small-batch craft brewery in Fountain Hills, Arizona, built by three friends uniting fermentation craft, disciplined brew-day systems, and relentless recipe iteration.',
  city: 'Fountain Hills, AZ',
  location: 'Fountain Hills, Arizona',
  url: 'https://www.yobrobrewery.com',
  ogImage: '/yb_beer_glass.webp',
  ageNotice:
    'Please enjoy responsibly. Must be 21+ to consume alcoholic beverages.',
  socials: {
    instagram: {
      label: 'Instagram',
      handle: '@yobrobrewery',
      href: 'https://www.instagram.com/yobrobrewery',
    },
    youtube: {
      label: 'YouTube',
      handle: '@YoBroBrewery',
      href: 'https://www.youtube.com/@YoBroBrewery',
    },
    github: {
      label: 'GitHub',
      handle: 'YoBroBrewery/yobrobrewery.com',
      href: 'https://github.com/YoBroBrewery/yobrobrewery.com',
    },
  },
} as const;

export type BeerStatus = 'On Tap' | 'Small Batch' | 'In the Fermentor';

export const BEER_STATUS_FILTERS: readonly ('All' | BeerStatus)[] = [
  'All',
  'On Tap',
  'Small Batch',
  'In the Fermentor',
] as const;

export interface Beer {
  id: string;
  name: string;
  style: string;
  status: BeerStatus;
  abv: string;
  ibu: number;
  batchCode: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  summary: string;
  tastingNotes: string;
  malts: string[];
  hops: string[];
  yeast: string;
  brewerNote: string;
  featured: boolean;
}

export const BEERS: Beer[] = [
  {
    id: 'batch-one-amber',
    name: 'Batch #1 Desert Amber',
    style: 'American Amber Ale',
    status: 'On Tap',
    abv: '5.6%',
    ibu: 34,
    batchCode: 'Batch #01',
    image: '/yb_first_beer.webp',
    imageAlt:
      'Pint glass of Yo Bro Brewery Batch #1 Desert Amber ale alongside an amber bottle and hand-numbered #1 bottle cap',
    imagePosition: 'object-[50%_55%]',
    summary:
      'Our flagship amber ale that started it all — toasted caramel malt warmth balanced by crisp pine and citrus bitterness.',
    tastingNotes:
      'Deep copper pour with a creamy ivory head. Aromas of toasted biscuit, light toffee, and bright grapefruit peel finish clean and dry.',
    malts: ['German Pilsner', 'Munich', 'Crystal 60L', 'Carapils'],
    hops: ['Cascade', 'Centennial'],
    yeast: 'US-05 American Ale',
    brewerNote:
      'The first recipe we bottled and marked with a sharpie #1 cap. Still our benchmark for balance and drinkability.',
    featured: true,
  },
  {
    id: 'fountain-hills-copper-pale',
    name: 'Fountain Hills Copper Pale',
    style: 'West Coast Pale Ale',
    status: 'On Tap',
    abv: '5.4%',
    ibu: 42,
    batchCode: 'Batch #07',
    image: '/yb_beer_pour.webp',
    imageAlt:
      'Fresh draft pour of Fountain Hills Copper Pale ale from a stainless tap tower into a tulip glass',
    imagePosition: 'object-[50%_55%]',
    summary:
      'Poured crisp off the stainless draft tower with punchy citrus aromatics, a snappy malt backbone, and a bone-dry desert finish.',
    tastingNotes:
      'Bright tangerine, crushed pine needle, and fresh-baked cracker crust with lingering resinous hop character.',
    malts: ['Pilsner Malt', '2-Row Pale', 'Vienna'],
    hops: ['Centennial', 'Mosaic', 'Cascade'],
    yeast: 'Chico Clean Ale',
    brewerNote:
      'Dialed in across seven iterations for Arizona patio weather — aromatic enough for hop heads, crisp enough for a second pint.',
    featured: true,
  },
  {
    id: 'chinook-simcoe-west-coast-ipa',
    name: 'Keg-Hopped West Coast IPA',
    style: 'West Coast IPA',
    status: 'Small Batch',
    abv: '6.8%',
    ibu: 68,
    batchCode: 'Batch #11',
    image: '/yb_kegs.webp',
    imageAlt:
      'Two stainless Corny kegs inside a cold chamber labeled with masking-tape hop notes for Centennial, Chinook, and Simcoe additions',
    imagePosition: 'object-[50%_50%]',
    summary:
      'Double dry-hopped directly in stainless Corny kegs with taped-on notes of Centennial, Chinook, and Simcoe.',
    tastingNotes:
      'Dank pine sap, ripe grapefruit zest, and subtle passionfruit layered over a lean, ultra-clean Pilsner malt base.',
    malts: ['German Pilsner', 'American 2-Row', 'Acidulated Malt'],
    hops: ['Centennial (2 oz)', 'Chinook (1 oz)', 'Simcoe (0.5 oz)'],
    yeast: 'WLP001 California Ale',
    brewerNote:
      'Closed-transfer keg hopping keeps oxygen out and locks in saturated West Coast hop oils from the first pull to the last.',
    featured: true,
  },
  {
    id: 'golden-rule-pilsner',
    name: 'Golden Rule Pilsner',
    style: 'Crisp Craft Pilsner',
    status: 'On Tap',
    abv: '4.9%',
    ibu: 30,
    batchCode: 'Batch #14',
    image: '/yb_beer_glass.webp',
    imageAlt:
      'Tulip glass of golden-amber Yo Bro craft beer with dense creamy foam resting on a black honeycomb drip tray',
    imagePosition: 'object-[50%_50%]',
    summary:
      'Inspired by Vinny’s golden rule of brewing: start with Pilsner malt, give fermentation patience, and let clarity shine.',
    tastingNotes:
      'Delicate floral noble-hop spice, light honeyed grain sweetness, sparkling carbonation, and a refreshing herbal snap.',
    malts: ['100% Floor-Malted Pilsner'],
    hops: ['Hallertau Mittelfrüh', 'Saaz'],
    yeast: 'W-34/70 German Lager',
    brewerNote:
      'Slow cold conditioning at 34°F delivers razor-sharp clarity and lets the pure Pilsner malt sing with nowhere to hide.',
    featured: false,
  },
  {
    id: 'unitank-304-cold-crash-ipa',
    name: 'Unitank 304 Cold-Crash IPA',
    style: 'Experimental Cold IPA',
    status: 'In the Fermentor',
    abv: '6.5%',
    ibu: 55,
    batchCode: 'Batch #18',
    image: '/yb_fermentor.webp',
    imageAlt:
      'Ss Brewtech 304 stainless jacketed conical fermentor and glycol chiller displaying digital FTSs temperature control',
    imagePosition: 'object-[50%_45%]',
    summary:
      'Currently conditioning in our glycol-jacketed Ss Brewtech 304 conical — fermented clean and crashed to 34°F for vivid hop expression.',
    tastingNotes:
      'Expected notes of white peach, lime zest, and crushed cedar with a brisk lager-like finish and velvety foam stability.',
    malts: ['Pilsner Malt', 'Flaked Rice', 'Malted Oats'],
    hops: ['Citra', 'Simcoe', 'Idaho 7'],
    yeast: 'Hybrid Clean Lager',
    brewerNote:
      'Precision glycol ramping keeps esters tightly controlled while we test two staggered biotransformation hop charges.',
    featured: false,
  },
  {
    id: 'red-cap-small-batch-lager',
    name: 'Red Cap Bottle-Conditioned Amber',
    style: 'Vienna-Style Small-Batch Lager',
    status: 'Small Batch',
    abv: '5.2%',
    ibu: 24,
    batchCode: 'Batch #16',
    image: '/yb_brews.webp',
    imageAlt:
      'Rows of chilled amber glass beer bottles sealed with red, green, and gold crown caps inside the brewery cooler',
    imagePosition: 'object-[50%_50%]',
    summary:
      'Hand-bottled micro-batch split across color-coded caps to compare yeast strains and conditioning times side by side.',
    tastingNotes:
      'Malty toasted bread crust, gentle nutty richness, soft noble hop bitterness, and fine natural bottle carbonation.',
    malts: ['Vienna Malt', 'German Pilsner', 'Caramunich II'],
    hops: ['Tettnang', 'Hallertau Tradition'],
    yeast: 'Bavarian Lager (Split-Batch Trial)',
    brewerNote:
      'Red, green, and gold caps mark our split-trial runs — each test teaches us something new before scaling to full kegs.',
    featured: false,
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'taproom-pour',
    src: '/yb_beer_glass.webp',
    alt: 'Glowing amber craft beer in a tulip glass with dense foam on a honeycomb kegerator drip tray',
    title: 'Fresh Off the Tap',
    caption: 'Amber clarity and dense foam straight from the Fountain Hills kegerator.',
    objectPosition: 'object-[50%_50%]',
  },
  {
    id: 'draft-pull',
    src: '/yb_beer_pour.webp',
    alt: 'Brewer pulling a fresh pint from a stainless steel dual-faucet draft tower',
    title: 'Stainless Draft Pull',
    caption: 'Dialing carbonation and pour geometry right off the tap tower.',
    objectPosition: 'object-[50%_45%]',
  },
  {
    id: 'batch-one',
    src: '/yb_first_beer.webp',
    alt: 'First-ever Yo Bro Brewery bottled beer poured into a glass beside a bottle cap labeled #1',
    title: 'Batch #1 Milestone',
    caption: 'Where Yo Bro started — our very first bottle-conditioned pour.',
    objectPosition: 'object-[50%_55%]',
  },
  {
    id: 'unitank-glycol',
    src: '/yb_fermentor.webp',
    alt: 'Ss Brewtech 304 stainless conical fermentor paired with a digital glycol chiller set for cold crashing to 34 degrees',
    title: 'Glycol-Controlled Fermentation',
    caption: 'Ss Brewtech 304 unitank and FTSs glycol chiller locking in every degree.',
    objectPosition: 'object-[50%_45%]',
  },
  {
    id: 'corny-kegs',
    src: '/yb_kegs.webp',
    alt: 'Stainless 5-gallon kegs in cold storage marked with taped dry-hop schedules',
    title: 'Keg-Hopped Small Batches',
    caption: 'Taped hop notes on stainless kegs tracking Centennial, Chinook, and Simcoe trials.',
    objectPosition: 'object-[50%_50%]',
  },
  {
    id: 'bottled-trials',
    src: '/yb_brews.webp',
    alt: 'Chilled amber beer bottles sealed with red, green, and gold crown caps in cold storage',
    title: 'Color-Coded Bottle Trials',
    caption: 'Red, green, and gold caps organizing split-batch experiments for side-by-side tastings.',
    objectPosition: 'object-[50%_50%]',
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  focus: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  quote: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'vincent-tereso',
    name: 'Vincent Tereso',
    role: 'Co-Founder & Brewer',
    focus: 'Recipe Craft & Fermentation Art',
    image: '/vinny_profile.webp',
    imageAlt: 'Vincent Tereso, Co-Founder and Brewer at Yo Bro Brewery',
    imagePosition: 'object-[50%_20%]',
    quote:
      "Yo Bro Brewing is our passion for beer; it's our take at building something together as friends. We've started from scratch, we've gone deep into unknown waters (with yeast, and malt, and hops) to figure out what works and what doesn't work. Anything great takes time and the fermentation process is an art. Running a business isn't easy, there's always more work to be done, but make sure you stick with your bros and talk shit over a beer. Follow the golden rule (use Pilsner malt)!",
  },
  {
    id: 'nicolas-deassis',
    name: 'Nicolas DeAssis',
    role: 'Co-Founder & Brewer',
    focus: 'Brew-Day Execution & Operations',
    image: '/nick_profile.webp',
    imageAlt: 'Nicolas DeAssis, Co-Founder and Brewer at Yo Bro Brewery',
    imagePosition: 'object-[68%_18%]',
    quote:
      'Any dedicated brewer will tell you that it takes immense hard work and heart to brew a fine beer at Yo Bro Brewery we agree. In an industry where the product is king, countless hours of research need to be dedicated to even the smallest of processes to ensure all the details are tuned perfectly to make every brew day successful in resulting in the best-tasting beer possible time and time again. Add running a business on top of the already complex nature of brewing and execution becomes even more strenuous and demanding. Here at Yo Bro Brewery, we strongly believe leveraging organization not only as a mantra but as a tool gives us the greatest opportunity at achieving our goal. At the end of the day, our goal here at Yo Bro Brewery is to passionately ensure all our clients have a delicious, refreshing, and well-crafted brew to enjoy amongst friends.',
  },
  {
    id: 'jason-michelson',
    name: 'Jason Michelson',
    role: 'Co-Founder & Brewer',
    focus: 'Brewing Science & Experimentation',
    image: '/jason_profile.webp',
    imageAlt: 'Jason Michelson, Co-Founder and Brewer at Yo Bro Brewery',
    imagePosition: 'object-[50%_22%]',
    quote:
      'Science has been a passion of mine since I was a child. Ever since I can remember I have been striving to learn and improve. Constantly looking for a worthwhile avenue to invest my time in and strive for greatness. Yo Bro is that avenue. Where precision measurements and experimentation are at the forefront of our process. Iterating on something for thousands of hours and nearing perfection, but never quite reaching it. A process I aim to follow for the rest of my life. Creating beer that I can proudly drink. We will never be satisfied and that is our biggest strength as brewers.',
  },
];

export const BREWING_PILLARS = [
  {
    step: '01',
    title: 'Quality Malt & Honest Ingredients',
    description:
      'Every recipe starts with clean base malts — often floor-malted Pilsner — paired with whole-cone and pellet hops selected for aroma clarity rather than gimmicks.',
  },
  {
    step: '02',
    title: 'Glycol-Controlled Fermentation',
    description:
      'Our Ss Brewtech 304 jacketed conical and digital glycol chiller hold fermentation and 34°F cold-crash targets within a fraction of a degree.',
  },
  {
    step: '03',
    title: 'Measured, Split-Batch Iteration',
    description:
      'We log every gravity curve, dry-hop weight, and bottle-conditioning trial — iterating batch after batch until a beer earns its place on tap.',
  },
] as const;
