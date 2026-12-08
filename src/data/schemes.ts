export interface Scheme {
  id: 'packaging' | 'weee' | 'batteries' | 'textiles';
  name: string;
  short: string;
  icon: string;
  legalBasis: string;
  who: string;
  steps: string[];
  mistakes: string[];
}

export const SCHEMES: Scheme[] = [
  {
    id: 'packaging',
    name: 'Packaging EPR',
    short: 'You pay for the collection and recycling of the cartons, bags and bottles your product is sold in.',
    icon: 'package',
    legalBasis: 'PPWR — Regulation (EU) 2025/40, applicable from 12 August 2026, plus 27 national producer-responsibility laws.',
    who: 'Anyone who first places a packaged product on the market of a member state — including a non-EU seller shipping direct to consumers. The importer is liable in most states, but a direct-to-consumer seller is treated as the producer.',
    steps: [
      'Register in the national producer register and obtain the registration number.',
      'Sign a contract with a licensed packaging collection scheme for the volumes you put on the market.',
      'Declare volumes by material and weight, at least annually.',
      'Print the required sorting label (Triman, Info-tri, Green Dot or national equivalent) where the country requires it.',
      'Give the registration number to every marketplace you list on.',
    ],
    mistakes: [
      'Registering with the state register but never licensing volumes with a scheme — the register alone does not cover you.',
      'Using the German LUCID number as if it were valid across the EU. It is not.',
      'Forgetting that the marketplace may be treated as the producer if you do not provide a number.',
    ],
  },
  {
    id: 'weee',
    name: 'WEEE / e-waste EPR',
    short: 'Producer responsibility for electrical and electronic equipment: registration, take-back and recycling fees.',
    icon: 'plug',
    legalBasis: 'Directive 2012/19/EU on waste electrical and electronic equipment, transposed nationally.',
    who: 'Manufacturers, importers and, in several states, distance sellers of anything with a plug, a battery or a circuit — including small gadgets and accessories sold separately.',
    steps: [
      'Check whether your product falls into an EEE category (household or professional).',
      'Register the brand with the national WEEE register.',
      'Join an approved take-back scheme and declare units/weight.',
      'Show the crossed-out wheelie bin symbol and producer identification on the product or packaging.',
      'Keep the registration number for marketplace compliance forms.',
    ],
    mistakes: [
      'Assuming a product without a battery cannot be EEE — a USB-powered lamp is EEE.',
      'Registering the product instead of the brand; registrations are brand-based in most states.',
      'Leaving the old registration open after switching legal entity.',
    ],
  },
  {
    id: 'batteries',
    name: 'Battery EPR',
    short: 'Registration and reporting for portable, button, industrial and EV batteries — including batteries sealed into devices.',
    icon: 'battery',
    legalBasis: 'Battery Regulation (EU) 2023/1542, with producer registration obligations applying across the EU.',
    who: 'Anyone placing batteries on the market, including sellers of devices with a sealed-in battery and sellers of loose batteries.',
    steps: [
      'Register as a battery producer in each market where you place batteries.',
      'Join an approved battery collection scheme.',
      'Label with the crossed-out bin, capacity and chemistry symbols.',
      'Declare the weight and chemistry of batteries put on the market.',
    ],
    mistakes: [
      'Treating an earbud as electronics only — the lithium cell triggers battery EPR too.',
      'Ignoring button cells in novelties, keyrings and greeting cards.',
      'Using an old battery registration after changing the brand name.',
    ],
  },
  {
    id: 'textiles',
    name: 'Textile EPR',
    short: 'Producer responsibility for clothing, footwear and household textiles, live in France and the Netherlands and rolling out across the EU.',
    icon: 'shirt',
    legalBasis: 'National schemes (France: Refashion; Netherlands: UPV Textiel; Spain: textile EPR) and the forthcoming EU-wide textile EPR under the amended Waste Framework Directive.',
    who: 'Brands, importers and distance sellers of clothing, shoes and household textiles — including print-on-demand sellers whose production partner ships from inside the EU.',
    steps: [
      'Confirm whether your destination country has an active textile EPR scheme.',
      'Register with the designated eco-organisme and obtain the IDU or registration number.',
      'Pay the contribution based on units or tonnage and fibre mix.',
      'Add the required sorting label where the scheme demands it.',
    ],
    mistakes: [
      'Assuming print-on-demand removes the obligation — the seller is usually the producer on paper.',
      'Missing that France requires a separate IDU for textiles in addition to packaging.',
      'Forgetting that shoes often fall under a different scheme than clothing.',
    ],
  },
];

export const schemeById = (id: string) => SCHEMES.find((s) => s.id === id);
