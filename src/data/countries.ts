export interface SchemeInfo {
  /** Does the scheme apply to a producer placing relevant goods on this market? */
  required: boolean;
  /** Register / eco-organisme / producer responsibility organisation. */
  register?: string;
  /** Competent authority or coordinating body. */
  authority?: string;
  /** Public registration portal. */
  url?: string;
  /** The identifier marketplaces ask for. */
  idLabel?: string;
  notes?: string;
}

export interface Country {
  code: string;
  slug: string;
  name: string;
  localName: string;
  flag: string;
  /** EU official languages used for consumer-facing information. */
  languages: string[];
  tier: 1 | 2;
  confidence: 'high' | 'medium';
  summary: string;
  packaging: SchemeInfo;
  weee: SchemeInfo;
  batteries: SchemeInfo;
  textiles?: SchemeInfo;
  notes?: string[];
  officialList?: string;
}

const EU_EPR_LIST = 'https://environment.ec.europa.eu/topics/circular-economy/extended-producer-responsibility_en';

export const COUNTRIES: Country[] = [
  {
    code: 'DE', slug: 'germany', name: 'Germany', localName: 'Deutschland', flag: '🇩🇪', languages: ['de'], tier: 1, confidence: 'high',
    summary:
      'The strictest packaging market in the EU. A packaged product cannot legally be listed without a LUCID registration number and packaging volumes licensed with a dual system. Amazon.de checks LUCID before it lets a listing go live.',
    packaging: {
      required: true,
      register: 'LUCID Packaging Register (ZSVR) plus a dual system licence',
      authority: 'Zentrale Stelle Verpackungsregister (ZSVR)',
      url: 'https://lucid.verpackungsregister.de/',
      idLabel: 'LUCID registration number (DE + 13 digits)',
      notes:
        'Registration is free and open to producers established outside Germany. Licensing the actual volumes with a dual system (Der Grüne Punkt, Interseroh+, Reclay, Lizenzero and others) is a separate paid contract — sellers routinely confuse the two.',
    },
    weee: {
      required: true,
      register: 'stiftung ear (ElektroG)',
      authority: 'stiftung ear',
      url: 'https://www.stiftung-ear.de/',
      idLabel: 'WEEE-Reg.-Nr. DE + 8 digits',
      notes: 'Register the brand and every device category before the first unit is sold. Registration is per brand, not per product.',
    },
    batteries: {
      required: true,
      register: 'stiftung ear (BattG register)',
      authority: 'stiftung ear',
      url: 'https://www.stiftung-ear.de/',
      idLabel: 'BattG registration number',
      notes: 'Applies to anyone placing batteries or battery-containing devices on the German market, including sealed-in batteries.',
    },
    notes: [
      'Non-EU sellers usually appoint a German authorised representative for packaging and an EU responsible person for GPSR — these are two different roles.',
      'The LUCID number must be visible on the marketplace listing and on invoices where required.',
    ],
  },
  {
    code: 'FR', slug: 'france', name: 'France', localName: 'France', flag: '🇫🇷', languages: ['fr'], tier: 1, confidence: 'high',
    summary:
      'France runs one of the widest EPR systems in Europe: packaging, electricals, batteries, textiles, furniture and tyres. Every scheme produces a unique identifier (IDU) registered in ADEME’s SYDEREP portal, and marketplaces ask for it per category.',
    packaging: {
      required: true,
      register: 'Citeo or Adelphe (household), Citeo Pro (professional packaging)',
      authority: 'ADEME — SYDEREP register',
      url: 'https://www.syderep.ademe.fr/',
      idLabel: 'IDU / UIN (Identifiant Unique)',
      notes:
        'The Triman logo and the Info-tri sorting instruction are mandatory on most household packaging sold in France. Both are generated from the Citeo/Adelphe reference files.',
    },
    weee: {
      required: true,
      register: 'ecosystem or Ecologic',
      authority: 'ADEME — SYDEREP register',
      url: 'https://www.syderep.ademe.fr/',
      idLabel: 'IDU (WEEE scheme)',
    },
    batteries: {
      required: true,
      register: 'Corepile or Screlec',
      authority: 'ADEME — SYDEREP register',
      url: 'https://www.syderep.ademe.fr/',
      idLabel: 'IDU (battery scheme)',
    },
    textiles: {
      required: true,
      register: 'Refashion',
      authority: 'ADEME — SYDEREP register',
      url: 'https://www.syderep.ademe.fr/',
      idLabel: 'IDU (textile scheme)',
      notes: 'Covers clothing, household linen and footwear placed on the French market.',
    },
    notes: [
      'Since 2022 the IDU must be provided to marketplaces and to business customers; Amazon.fr collects one IDU per EPR category.',
      'France is the only EU market where a marketplace will block a listing for a missing textile EPR number.',
    ],
  },
  {
    code: 'IT', slug: 'italy', name: 'Italy', localName: 'Italia', flag: '🇮🇹', languages: ['it'], tier: 1, confidence: 'high',
    summary:
      'Italy splits producer responsibility between CONAI (packaging, by material consortium) and two dedicated registers for electricals and batteries. Annual declarations are the part sellers forget — the registration is not the end of the obligation.',
    packaging: {
      required: true,
      register: 'CONAI plus a material consortium (COREPLA, COMIECO, RICREA, ...)',
      authority: 'CONAI',
      url: 'https://www.conai.org/',
      idLabel: 'CONAI registration number',
      notes: 'Registration is followed by an annual environmental declaration (Dichiarazione Ambientale) and a contribution based on material type and weight.',
    },
    weee: {
      required: true,
      register: 'Registro AEE via a consortium, reported to the CdC RAEE',
      authority: 'Centro di Coordinamento RAEE',
      url: 'https://www.cdcraee.it/',
      idLabel: 'Registro AEE number',
    },
    batteries: {
      required: true,
      register: 'Registro Pile via a consortium',
      authority: 'Centro di Coordinamento Pile',
      url: 'https://cdcbatterie.it/',
      idLabel: 'Registro Pile number',
    },
    notes: [
      'A foreign producer with no Italian establishment must appoint a fiscal representative for the registration and for the annual contribution.',
    ],
  },
  {
    code: 'ES', slug: 'spain', name: 'Spain', localName: 'España', flag: '🇪🇸', languages: ['es'], tier: 1, confidence: 'high',
    summary:
      'Spain has a two-layer system: sectoral systems such as Ecoembes for household packaging, plus registration in the producer register of the autonomous community where you operate. The regional register number is what Spanish marketplaces request.',
    packaging: {
      required: true,
      register: 'Ecoembes (household) and/or professional packaging system, plus regional registration',
      authority: 'Autonomous community register + Ecoembes',
      url: 'https://www.ecoembes.com/',
      idLabel: 'Número de registro de productor (regional)',
      notes: 'Royal Decree 1055/2022 refunded packaging EPR with eco-modulated fees, so the declared material mix changes the fee.',
    },
    weee: {
      required: true,
      register: 'SCRAP such as Ecolec, Ecoasimelec, Ambilamp, plus RII-AEE registration',
      authority: 'Registro Integrado Industrial (RII-AEE)',
      url: 'https://www.miteco.gob.es/',
      idLabel: 'RII-AEE registration number',
    },
    batteries: {
      required: true,
      register: 'SCRAP plus RII-PYA registration',
      authority: 'Registro Integrado Industrial (RII-PYA)',
      url: 'https://www.miteco.gob.es/',
      idLabel: 'RII-PYA registration number',
    },
    textiles: {
      required: true,
      register: 'SCRAP under the Spanish textile EPR scheme',
      authority: 'Autonomous community register',
      idLabel: 'Textile producer registration',
      notes: 'Spain introduced dedicated textile producer responsibility; obligations are phased in and the SCRAP landscape is still consolidating.',
    },
    notes: ['Registration is per autonomous community, so a seller shipping from Madrid to Catalonia may need more than one registration.'],
  },
  {
    code: 'NL', slug: 'netherlands', name: 'Netherlands', localName: 'Nederland', flag: '🇳🇱', languages: ['nl'], tier: 1, confidence: 'high',
    summary:
      'The Netherlands is administratively simple: one packaging fund, one WEEE organisation, one battery organisation — and annual declarations with weight-based fees. The trap is under-declaring packaging weight.',
    packaging: {
      required: true,
      register: 'Afvalfonds Verpakkingen',
      authority: 'Afvalfonds Verpakkingen',
      url: 'https://www.afvalfondsverpakkingen.nl/',
      idLabel: 'Afvalfonds registration number',
      notes: 'Producers pay a waste management contribution (afvalbeheerbijdrage) per kilogramme and material, and file an annual declaration. Sellers importing via a Dutch fulfilment service provider often inherit the obligation.',
    },
    weee: {
      required: true,
      register: 'Weee Nederland / Stichting Open',
      authority: 'Stichting Open',
      url: 'https://nationaalweeeregister.nl/',
      idLabel: 'WEEE registration number',
    },
    batteries: {
      required: true,
      register: 'Stibat',
      authority: 'Stibat',
      url: 'https://www.stibat.nl/',
      idLabel: 'Battery registration number',
    },
    textiles: {
      required: true,
      register: 'UPV Textiel via Stichting UPV Textiel',
      authority: 'Stichting UPV Textiel',
      url: 'https://www.stichtingupvtextiel.nl/',
      idLabel: 'Textile UPV registration',
      notes: 'The Dutch textile EPR (UPV Textiel) applies to clothing and household textiles placed on the Dutch market.',
    },
    notes: ['Fulfilment service providers in the Netherlands (Amazon FBA, 3PLs) are themselves treated as importers for packaging purposes.'],
  },
  {
    code: 'BE', slug: 'belgium', name: 'Belgium', localName: 'België / Belgique', flag: '🇧🇪', languages: ['nl', 'fr'], tier: 1, confidence: 'high',
    summary:
      'Belgium separates household packaging (Fost Plus) from industrial packaging (Valipac) and requires registration with the Interregional Packaging Commission. Getting the household/industrial split wrong is the most common error.',
    packaging: {
      required: true,
      register: 'Fost Plus (household) or Valipac (industrial), registered with the IVC/CIE',
      authority: 'Interregional Packaging Commission (IVC / CIE)',
      url: 'https://www.ivcie.be/',
      idLabel: 'IVC/CIE registration number',
      notes: 'Annual declaration of packaging put on the Belgian market, split by material and by household vs industrial use.',
    },
    weee: {
      required: true,
      register: 'Recupel',
      authority: 'Recupel',
      url: 'https://www.recupel.be/',
      idLabel: 'Recupel registration number',
    },
    batteries: {
      required: true,
      register: 'Bebat',
      authority: 'Bebat',
      url: 'https://www.bebat.be/',
      idLabel: 'Bebat registration number',
    },
    notes: ['Belgium has three regions with separate environmental administrations; the IVC registration is the part that matters for marketplaces.'],
  },
  {
    code: 'AT', slug: 'austria', name: 'Austria', localName: 'Österreich', flag: '🇦🇹', languages: ['de'], tier: 1, confidence: 'high',
    summary:
      'One registration body (EAK) covers packaging, electricals and batteries, but packaging volumes still have to be licensed with a collection system such as ARA. Register once, then declare volumes every year.',
    packaging: {
      required: true,
      register: 'EAK registration plus a collection system (ARA, Altstoff Recycling Austria, ...)',
      authority: 'EAK — Verpackungskoordinierungsstelle',
      url: 'https://www.eak-austria.at/',
      idLabel: 'EAK registration number',
      notes: 'Austria applies a “first placement on the market” rule: the first company to place a packaged product on the Austrian market is the producer, which is often the importer.',
    },
    weee: {
      required: true,
      register: 'EAK',
      authority: 'EAK',
      url: 'https://www.eak-austria.at/',
      idLabel: 'EAK WEEE registration number',
    },
    batteries: {
      required: true,
      register: 'EAK',
      authority: 'EAK',
      url: 'https://www.eak-austria.at/',
      idLabel: 'EAK battery registration number',
    },
  },
  {
    code: 'PL', slug: 'poland', name: 'Poland', localName: 'Polska', flag: '🇵🇱', languages: ['pl'], tier: 1, confidence: 'high',
    summary:
      'Poland puts packaging, WEEE and battery obligations behind a single register: BDO. Without a BDO entry and an EPR contract with an authorised organisation, a listing can be reported and fined.',
    packaging: {
      required: true,
      register: 'BDO entry plus a contract with an authorised packaging organisation',
      authority: 'Ministry of Climate and Environment — BDO',
      url: 'https://bdo.mos.gov.pl/',
      idLabel: 'BDO number',
      notes: 'The BDO entry is made at the marshal office. Annual reporting and product fees (opłata produktowa) follow.',
    },
    weee: {
      required: true,
      register: 'BDO',
      authority: 'BDO',
      url: 'https://bdo.mos.gov.pl/',
      idLabel: 'BDO number (WEEE)',
    },
    batteries: {
      required: true,
      register: 'BDO',
      authority: 'BDO',
      url: 'https://bdo.mos.gov.pl/',
      idLabel: 'BDO number (batteries)',
    },
    notes: ['Poland has been enforcing BDO checks on marketplaces since 2023, and the register is public — buyers and competitors can look you up.'],
  },
  {
    code: 'SE', slug: 'sweden', name: 'Sweden', localName: 'Sverige', flag: '🇸🇪', languages: ['sv'], tier: 1, confidence: 'high',
    summary:
      'Sweden requires producers to be affiliated with an approved collection scheme and to report volumes to the Swedish EPA. Registration is not centralised in one portal, which is why most sellers use a scheme that files on their behalf.',
    packaging: {
      required: true,
      register: 'Approved collection scheme (e.g. Näringslivets Producentansvar) with reporting to Naturvårdsverket',
      authority: 'Naturvårdsverket (Swedish EPA)',
      url: 'https://www.naturvardsverket.se/',
      idLabel: 'Producer registration with a collection scheme',
      notes: 'The municipality collects household packaging; the producer pays through the scheme. Reporting is annual and weight-based.',
    },
    weee: {
      required: true,
      register: 'El-Kretsen or a comparable approved scheme',
      authority: 'Naturvårdsverket',
      url: 'https://www.el-kretsen.se/',
      idLabel: 'WEEE producer registration',
    },
    batteries: {
      required: true,
      register: 'Batteriinsamlingen or a comparable scheme',
      authority: 'Naturvårdsverket',
      url: 'https://www.batteriinsamlingen.se/',
      idLabel: 'Battery producer registration',
    },
  },
  {
    code: 'IE', slug: 'ireland', name: 'Ireland', localName: 'Éire', flag: '🇮🇪', languages: ['en', 'ga'], tier: 1, confidence: 'high',
    summary: 'Ireland is one of the easier markets: Repak for packaging, WEEE Ireland or ERP for electricals and batteries, all with annual declarations.',
    packaging: {
      required: true,
      register: 'Repak',
      authority: 'Repak',
      url: 'https://www.repak.ie/',
      idLabel: 'Repak membership number',
      notes: 'Fees are based on tonnage and material; small producers pay a banded minimum.',
    },
    weee: {
      required: true,
      register: 'WEEE Ireland or ERP Ireland',
      authority: 'WEEE Ireland',
      url: 'https://www.weeeireland.ie/',
      idLabel: 'WEEE registration number',
    },
    batteries: {
      required: true,
      register: 'WEEE Ireland or ERP Ireland',
      authority: 'WEEE Ireland',
      url: 'https://www.weeeireland.ie/',
      idLabel: 'Battery registration number',
    },
    notes: ['English is sufficient for consumer information in Ireland; Irish is not required for product safety information.'],
  },
  {
    code: 'PT', slug: 'portugal', name: 'Portugal', localName: 'Portugal', flag: '🇵🇹', languages: ['pt'], tier: 1, confidence: 'high',
    summary: 'Portugal combines an APA producer register with the Ponto Verde system for packaging and consortium schemes for electricals and batteries.',
    packaging: {
      required: true,
      register: 'Sociedade Ponto Verde plus APA registration',
      authority: 'APA — Agência Portuguesa do Ambiente',
      url: 'https://www.pontoverde.pt/',
      idLabel: 'APA / Ponto Verde registration number',
    },
    weee: {
      required: true,
      register: 'Amb3E or ERP Portugal',
      authority: 'APA',
      url: 'http://www.anreee.pt/',
      idLabel: 'WEEE registration number',
    },
    batteries: {
      required: true,
      register: 'Amb3E or ERP Portugal',
      authority: 'APA',
      url: 'http://www.anreee.pt/',
      idLabel: 'Battery registration number',
    },
  },
  {
    code: 'DK', slug: 'denmark', name: 'Denmark', localName: 'Danmark', flag: '🇩🇰', languages: ['da'], tier: 1, confidence: 'high',
    summary:
      'Denmark introduced municipal-collection-based packaging EPR in 2025, administered through the producer responsibility register run by DPA. Foreign sellers are now caught by it, which was not the case under the old system.',
    packaging: {
      required: true,
      register: 'DPA — Producentansvarsregisteret',
      authority: 'Dansk Producentansvar (DPA)',
      url: 'https://www.producentansvar.dk/',
      idLabel: 'DPA producer registration number',
      notes: 'Registration and reporting are online. Fees are set per material and weight category.',
    },
    weee: {
      required: true,
      register: 'Elretur',
      authority: 'Elretur',
      url: 'https://www.elretur.dk/',
      idLabel: 'Elretur registration number',
    },
    batteries: {
      required: true,
      register: 'Batteriretur',
      authority: 'Batteriretur',
      url: 'https://www.batteriretur.dk/',
      idLabel: 'Battery registration number',
    },
  },

  /* ---- tier 2: obligations apply, but the scheme operator should be confirmed ---- */
  {
    code: 'CZ', slug: 'czechia', name: 'Czechia', localName: 'Česko', flag: '🇨🇿', languages: ['cs'], tier: 2, confidence: 'medium',
    summary: 'Packaging EPR is run through EKO-KOM; electricals and batteries through approved take-back schemes. Registration is a contract with the scheme, not a state portal.',
    packaging: { required: true, register: 'EKO-KOM', authority: 'EKO-KOM', url: 'https://www.ekokom.cz/', idLabel: 'EKO-KOM client number' },
    weee: { required: true, register: 'Elektrowin, RETELA or another approved scheme', authority: 'Ministry of the Environment', idLabel: 'WEEE scheme registration' },
    batteries: { required: true, register: 'ECOBAT or another approved scheme', authority: 'Ministry of the Environment', idLabel: 'Battery scheme registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'SK', slug: 'slovakia', name: 'Slovakia', localName: 'Slovensko', flag: '🇸🇰', languages: ['sk'], tier: 2, confidence: 'medium',
    summary: 'Slovakia uses authorised producer responsibility organisations for packaging, electricals and batteries, with registration through the national waste information system.',
    packaging: { required: true, register: 'NATUR-PACK, ENVI-PAK or another authorised OZV', authority: 'Ministry of Environment', idLabel: 'OZV registration number' },
    weee: { required: true, register: 'SEWA or another authorised scheme', authority: 'Ministry of Environment', idLabel: 'WEEE scheme registration' },
    batteries: { required: true, register: 'An authorised battery scheme', authority: 'Ministry of Environment', idLabel: 'Battery scheme registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'HU', slug: 'hungary', name: 'Hungary', localName: 'Magyarország', flag: '🇭🇺', languages: ['hu'], tier: 2, confidence: 'medium',
    summary: 'Since the 2023 waste concession, MOHU acts as the single concessionaire for packaging, electricals, batteries and tyres. Sellers register with MOHU rather than with separate schemes.',
    packaging: { required: true, register: 'MOHU MOL Hulladékgazdálkodási Zrt.', authority: 'MOHU', url: 'https://mohu.hu/', idLabel: 'MOHU registration number' },
    weee: { required: true, register: 'MOHU', authority: 'MOHU', url: 'https://mohu.hu/', idLabel: 'MOHU EPR registration' },
    batteries: { required: true, register: 'MOHU', authority: 'MOHU', url: 'https://mohu.hu/', idLabel: 'MOHU EPR registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'RO', slug: 'romania', name: 'Romania', localName: 'România', flag: '🇷🇴', languages: ['ro'], tier: 2, confidence: 'medium',
    summary: 'Romania requires an EPR contract with an authorised organisation and registration with the national environmental fund administration.',
    packaging: { required: true, register: 'An OIREP such as Eco-Rom Ambalaje', authority: 'AFM / Ministry of Environment', idLabel: 'OIREP registration' },
    weee: { required: true, register: 'ECOTIC or another authorised scheme', authority: 'Ministry of Environment', idLabel: 'WEEE scheme registration' },
    batteries: { required: true, register: 'An authorised battery scheme', authority: 'Ministry of Environment', idLabel: 'Battery scheme registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'BG', slug: 'bulgaria', name: 'Bulgaria', localName: 'България', flag: '🇧🇬', languages: ['bg'], tier: 2, confidence: 'medium',
    summary: 'Bulgaria uses licensed recovery organisations (Ecopack and others) with registration in the national register maintained by the Executive Environment Agency.',
    packaging: { required: true, register: 'Ecopack Bulgaria or another licensed organisation', authority: 'Executive Environment Agency (IAOS)', idLabel: 'EPR registration number' },
    weee: { required: true, register: 'A licensed WEEE organisation', authority: 'Executive Environment Agency', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'A licensed battery organisation', authority: 'Executive Environment Agency', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'GR', slug: 'greece', name: 'Greece', localName: 'Ελλάδα', flag: '🇬🇷', languages: ['el'], tier: 2, confidence: 'medium',
    summary: 'Greece relies on approved collective systems (HERRCO for packaging, Appliances Recycling for electricals) with registration in the national EPR register (EOAN).',
    packaging: { required: true, register: 'HERRCO (ΕΕΑΑ)', authority: 'EOAN — Hellenic Recycling Agency', url: 'https://www.herrco.gr/', idLabel: 'EPR registration number' },
    weee: { required: true, register: 'Appliances Recycling S.A. or another approved system', authority: 'EOAN', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An approved battery system', authority: 'EOAN', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'HR', slug: 'croatia', name: 'Croatia', localName: 'Hrvatska', flag: '🇭🇷', languages: ['hr'], tier: 2, confidence: 'medium',
    summary: 'Croatia requires registration in the national EPR register and a contract with an authorised packaging, WEEE or battery scheme.',
    packaging: { required: true, register: 'An authorised packaging scheme', authority: 'Ministry of Economy and Sustainable Development', idLabel: 'EPR registration number' },
    weee: { required: true, register: 'An authorised WEEE scheme', authority: 'Ministry of Economy and Sustainable Development', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An authorised battery scheme', authority: 'Ministry of Economy and Sustainable Development', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'SI', slug: 'slovenia', name: 'Slovenia', localName: 'Slovenija', flag: '🇸🇮', languages: ['sl'], tier: 2, confidence: 'medium',
    summary: 'Slovenia uses authorised producer responsibility organisations (Slopak for packaging) with registration in the national register.',
    packaging: { required: true, register: 'Slopak or another authorised organisation', authority: 'Ministry of the Environment', url: 'https://www.slopak.si/', idLabel: 'EPR registration number' },
    weee: { required: true, register: 'An authorised WEEE scheme', authority: 'Ministry of the Environment', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An authorised battery scheme', authority: 'Ministry of the Environment', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'LT', slug: 'lithuania', name: 'Lithuania', localName: 'Lietuva', flag: '🇱🇹', languages: ['lt'], tier: 2, confidence: 'medium',
    summary: 'Lithuania requires producers to join an authorised packaging, WEEE or battery management organisation and to report volumes through the national system.',
    packaging: { required: true, register: 'An authorised packaging management organisation', authority: 'Ministry of Environment', idLabel: 'EPR registration number' },
    weee: { required: true, register: 'An authorised WEEE organisation', authority: 'Ministry of Environment', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An authorised battery organisation', authority: 'Ministry of Environment', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'LV', slug: 'latvia', name: 'Latvia', localName: 'Latvija', flag: '🇱🇻', languages: ['lv'], tier: 2, confidence: 'medium',
    summary: 'Latvia uses authorised schemes (Latvijas Zaļais punkts for packaging) with registration in the state waste register.',
    packaging: { required: true, register: 'Latvijas Zaļais punkts or another authorised scheme', authority: 'State Environmental Service', idLabel: 'EPR registration number' },
    weee: { required: true, register: 'An authorised WEEE scheme', authority: 'State Environmental Service', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An authorised battery scheme', authority: 'State Environmental Service', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'EE', slug: 'estonia', name: 'Estonia', localName: 'Eesti', flag: '🇪🇪', languages: ['et'], tier: 2, confidence: 'medium',
    summary: 'Estonia requires producers to join a licensed producer responsibility organisation and register with the Environment Agency.',
    packaging: { required: true, register: 'Eesti Pakendiringlus, TVO or another licensed PRO', authority: 'Keskkonnaamet (Environment Agency)', idLabel: 'EPR registration number' },
    weee: { required: true, register: 'A licensed WEEE PRO', authority: 'Keskkonnaamet', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'A licensed battery PRO', authority: 'Keskkonnaamet', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'LU', slug: 'luxembourg', name: 'Luxembourg', localName: 'Luxembourg', flag: '🇱🇺', languages: ['fr', 'de'], tier: 2, confidence: 'medium',
    summary: 'Luxembourg uses Valorlux for packaging and separate approved systems for electricals and batteries, with registration at the Environment Administration.',
    packaging: { required: true, register: 'Valorlux', authority: 'Administration de l’environnement', url: 'https://www.valorlux.lu/', idLabel: 'Valorlux registration number' },
    weee: { required: true, register: 'An approved WEEE system', authority: 'Administration de l’environnement', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An approved battery system', authority: 'Administration de l’environnement', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'MT', slug: 'malta', name: 'Malta', localName: 'Malta', flag: '🇲🇹', languages: ['mt', 'en'], tier: 2, confidence: 'medium',
    summary: 'Malta uses two approved packaging schemes (GreenPak, Green MT) plus separate WEEE and battery obligations administered by the Environment and Resources Authority.',
    packaging: { required: true, register: 'GreenPak or Green MT', authority: 'ERA — Environment and Resources Authority', url: 'https://www.greenpak.com.mt/', idLabel: 'Scheme registration number' },
    weee: { required: true, register: 'An approved WEEE scheme', authority: 'ERA', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An approved battery scheme', authority: 'ERA', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
  {
    code: 'CY', slug: 'cyprus', name: 'Cyprus', localName: 'Κύπρος', flag: '🇨🇾', languages: ['el'], tier: 2, confidence: 'medium',
    summary: 'Cyprus uses approved collective systems (Green Dot Cyprus for packaging) with registration at the Department of Environment.',
    packaging: { required: true, register: 'Green Dot Cyprus', authority: 'Department of Environment', url: 'https://www.greendot.com.cy/', idLabel: 'Scheme registration number' },
    weee: { required: true, register: 'An approved WEEE system', authority: 'Department of Environment', idLabel: 'WEEE registration' },
    batteries: { required: true, register: 'An approved battery system', authority: 'Department of Environment', idLabel: 'Battery registration' },
    officialList: EU_EPR_LIST,
  },
];

export const countryBySlug = (slug: string) => COUNTRIES.find((c) => c.slug === slug);
export const countryByCode = (code: string) => COUNTRIES.find((c) => c.code === code);
export const tier1 = COUNTRIES.filter((c) => c.tier === 1);

export const EU_LANGUAGES_BY_COUNTRY: Record<string, string[]> = Object.fromEntries(
  COUNTRIES.map((c) => [c.code, c.languages]),
);
