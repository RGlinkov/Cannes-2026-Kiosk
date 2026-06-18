import { Speaker } from '@/servises/types';
import { simplifyKeys } from './../helpers'

const avatars = simplifyKeys(import.meta.glob('@/assets/img/cannes-2026/speakers/*.png', {
  import: 'default',
  eager: true
}))

// ==================== SPEAKERS ====================
export const getAvatarKey = (name: string): string => {
  return name.replace(/[\s\.\-]/g, '').replace(/[^a-zA-Z0-9]/g, '');
};

export const LiubovRuchinskaya: Speaker = {
  fullName: 'Liubov Ruchinskaya',
  company: 'Insights Lighthouse',
  position: 'Founder',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Liubov Ruchinskaya')],
  linkedInUrl: 'https://www.linkedin.com/in/globalinsights'
};

export const AartiBhaskaran: Speaker = {
  fullName: 'Aarti Bhaskaran',
  company: 'Snap Inc.',
  position: 'Global Head of Insights',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Aarti Bhaskaran')],
  linkedInUrl: 'https://www.linkedin.com/in/aarti-bhaskaran-b1658414/'
};

export const AliciaDean: Speaker = {
  fullName: 'Alicia Dean',
  company: 'Curve Analytics',
  position: 'Managing Partner - Co-CEO & CO-founder',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Alicia Dean')],
  linkedInUrl: 'https://www.linkedin.com/in/aliciamaydean/'
};

export const AnastasiaZdoroviak: Speaker = {
  fullName: 'Anastasia Zdoroviak',
  company: 'Snoonu',
  position: 'Chief Customer Experience Officer',
  country: 'Spain',
  avatarUrl: avatars[getAvatarKey('Anastasia Zdoroviak')],
  linkedInUrl: 'https://www.linkedin.com/in/anastasiia-zdoroviak?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
};

export const AnnaKepkaOliveira: Speaker = {
  fullName: 'Anna Kepka Oliveira',
  company: 'Restaurant Brands International RBI',
  position: 'Head of Strategy',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Anna Kepka Oliveira')],
  linkedInUrl: 'https://www.linkedin.com/in/anna-kepka-oliveira/'
};

export const AnneHinz: Speaker = {
  fullName: 'Anne Hinz',
  company: 'Beiersdorf',
  position: 'Global Brand Communication Lead Nivea',
  country: 'Germany',
  avatarUrl: avatars[getAvatarKey('Anne Hinz')],
  linkedInUrl: 'https://www.linkedin.com/in/anne-h-4168ab100/'
};

export const AnuragBanerjee: Speaker = {
  fullName: 'Anurag Banerjee',
  company: 'Quilt.AI',
  position: 'Co-Founder',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Anurag Banerjee')],
  linkedInUrl: 'https://www.linkedin.com/in/anurag-banerjee-6b014a1/'
};

export const AshishVerma: Speaker = {
  fullName: 'Ashish Verma',
  company: 'Curve Analytics',
  position: 'Managing Partner & Chief Client Officer',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Ashish Verma')],
  linkedInUrl: 'https://www.linkedin.com/in/ashish-verma-78a9706/'
};

export const BeatrizVigilanza: Speaker = {
  fullName: 'Beatriz Vigilanza',
  company: 'Unilever',
  position: 'Brand Manager Dove Men Care',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Beatriz Vigilanza')],
  linkedInUrl: 'https://www.linkedin.com/in/beatriz-vigilanza-603303125/'
};

export const BegoniaFafian: Speaker = {
  fullName: 'Begonia Fafian',
  company: 'The Coca-Cola Company',
  position: 'Global Human Insight and Marketing Performance VP',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Begonia Fafian')],
  linkedInUrl: 'https://www.linkedin.com/in/begonia-fafian-31b07b9'
};

export const BenBilboul: Speaker = {
  fullName: 'Ben Bilboul',
  company: 'Coolr',
  position: 'Chair',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Ben Bilboul')],
  linkedInUrl: 'https://uk.linkedin.com/in/ben-bilboul-87a4b32'
};

export const BenStead: Speaker = {
  fullName: 'Ben Stead',
  company: 'NEOM',
  position: 'Head of Brand And Experience',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Ben Stead')],
  linkedInUrl: 'https://www.linkedin.com/in/bds01'
};

export const BesteUsdikenDemir: Speaker = {
  fullName: 'Beste (Usdiken) Demir',
  company: 'Asahi',
  position: 'Group Strategic Planning & Insights Director',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Beste (Usdiken) Demir')],
  linkedInUrl: 'https://www.linkedin.com/in/beste-demir-2a73844/'
};

export const BilgeBalci: Speaker = {
  fullName: 'Bilge Balci',
  company: 'Insights Lighthouse',
  position: 'Senior Board Advisor',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Bilge Balci')],
  linkedInUrl: 'https://www.linkedin.com/in/bilge-balci'
};

export const BronwenAldridge: Speaker = {
  fullName: 'Bronwen Aldridge',
  company: 'Alliance Pharmaceuticals',
  position: 'Global Consumer Insight Director',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Bronwen Aldridge')],
  linkedInUrl: 'https://www.linkedin.com/in/bronwenaldridge?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
};

export const ByronSharp: Speaker = {
  fullName: 'Byron Sharp',
  company: 'Adelaide University',
  position: 'Professor of Marketing Science',
  country: 'Australia',
  avatarUrl: avatars[getAvatarKey('Byron Sharp')],
  linkedInUrl: 'https://www.linkedin.com/in/professorbyronsharp/'
};

export const CarleeWolfe: Speaker = {
  fullName: 'Carlee Wolfe',
  company: 'Hyatt Hotels',
  position: 'AVP, Integrated Talent and Organizational Effectiveness',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Carlee Wolfe')],
  linkedInUrl: 'https://www.linkedin.com/in/carleeawolfe'
};

export const ChrisCourtneySmith: Speaker = {
  fullName: 'Chris Courtney-Smith',
  company: 'The Times, News UK',
  position: 'Director of Data Operations',
  country: '',
  avatarUrl: avatars[getAvatarKey('Chris Courtney-Smith')],
  linkedInUrl: 'not found'
};

export const ChristiKobierecka: Speaker = {
  fullName: 'Christi Kobierecka',
  company: 'Curve Analytics',
  position: 'Consultant',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Christi Kobierecka')],
  linkedInUrl: 'https://www.linkedin.com/in/christik/'
};

export const ClaudiaCalori: Speaker = {
  fullName: 'Claudia Calori',
  company: 'Philips',
  position: 'Vice President, Head of Global Marketing Personal Health',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Claudia Calori')],
  linkedInUrl: 'https://www.linkedin.com/in/claudia-calori/'
};

export const DanielKim: Speaker = {
  fullName: 'Daniel Kim',
  company: 'LinkedIn',
  position: 'Head of Insights - EMEA & LATAM',
  country: 'Ireland',
  avatarUrl: avatars[getAvatarKey('Daniel Kim')],
  linkedInUrl: 'linkedin.com/in/dannyhkim'
};

export const DaraghKelly: Speaker = {
  fullName: 'Daragh Kelly',
  company: 'The Economist',
  position: 'Chief Data Officer',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Daragh Kelly')],
  linkedInUrl: 'https://www.linkedin.com/in/daragh-kelly-5b66a2/'
};

export const DrAngadChowdhry: Speaker = {
  fullName: 'Dr. Angad Chowdhry',
  company: 'Quilt.AI',
  position: 'Co-Founder',
  country: 'Singapore',
  avatarUrl: avatars[getAvatarKey('Dr. Angad Chowdhry')],
  linkedInUrl: 'https://www.linkedin.com/in/angadchowdhry/'
};

export const ElaineRodrigo: Speaker = {
  fullName: 'Elaine Rodrigo',
  company: 'Reckitt',
  position: 'Chief Insights & Analytics Officer, GenAI Marketing Lead',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Elaine Rodrigo')],
  linkedInUrl: 'https://www.linkedin.com/in/elaine-rodrigo-3b25b84/'
};

export const EmilyDobbing: Speaker = {
  fullName: 'Emily Dobbing',
  company: 'Curve Analytics',
  position: 'Partner - Head of Growth',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Emily Dobbing')],
  linkedInUrl: 'https://www.linkedin.com/in/emily-dobbing-b2b40b53/'
};

export const FennyLeautier: Speaker = {
  fullName: 'Fenny Leautier',
  company: 'Philips',
  position: 'Head of Consumer Insights',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Fenny Leautier')],
  linkedInUrl: 'https://www.linkedin.com/in/fenny-l%C3%A9autier-a0a3593/'
};

export const FlavioMarcondes: Speaker = {
  fullName: 'Flavio Marcondes',
  company: 'Restaurant Brands International RBI',
  position: 'Global Head of Strategy & Insights',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Flavio Marcondes')],
  linkedInUrl: 'https://www.linkedin.com/in/flavio-marcondes-9679a722?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
};

export const FrankBrezout: Speaker = {
  fullName: 'Frank Brezout',
  company: 'L\'Oreal',
  position: 'Humans and Brands CMI director',
  country: 'France',
  avatarUrl: avatars[getAvatarKey('Frank Brezout')],
  linkedInUrl: 'https://www.linkedin.com/in/frank-brezout-00b8311/'
};

export const GaelDeTalhouet: Speaker = {
  fullName: 'Gael De Talhouet',
  company: 'Essity',
  position: 'Vice President Brand Building',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Gael De Talhouet')],
  linkedInUrl: 'https://www.linkedin.com/in/gaeldetalhouet/'
};

export const GilesHadger: Speaker = {
  fullName: 'Giles Hadger',
  company: 'Diageo',
  position: 'Global Consumer Planning Director',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Giles Hadger')],
  linkedInUrl: 'uk.linkedin.com/in/giles-hedger-5702444a'
};

export const GiuliaIorio: Speaker = {
  fullName: 'Giulia Iorio',
  company: 'BAT',
  position: 'Global Vice President: Cross-Category Foresights',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Giulia Iorio')],
  linkedInUrl: 'https://www.linkedin.com/in/giulia-ndlovu/'
};

export const HakanYurdakul: Speaker = {
  fullName: 'Hakan Yurdakul',
  company: 'Bolt Insight',
  position: 'CEO',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Hakan Yurdakul')],
  linkedInUrl: 'https://www.linkedin.com/in/hakan-yurdakul-81832b12?utm_source=share_via&utm_content=profile&utm_medium=member_ios'
};

export const InnaMerenkova: Speaker = {
  fullName: 'Inna Merenkova',
  company: 'Insights Lighthouse',
  position: 'Chief Growth Officer',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Inna Merenkova')],
  linkedInUrl: 'https://www.linkedin.com/in/inna-merenkova/'
};

export const IremEnginKinyas: Speaker = {
  fullName: 'Irem Engin Kinyas',
  company: 'Unilever',
  position: 'Global Condiments and Plant Based CMI Manager',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Irem Engin Kinyas')],
  linkedInUrl: 'https://www.linkedin.com/in/iremengin/'
};

export const IrinaKabanova: Speaker = {
  fullName: 'Irina Kabanova',
  company: 'Nestle',
  position: 'Head of B2B Marketing and Digital, Zone Europe',
  country: 'Spain',
  avatarUrl: avatars[getAvatarKey('Irina Kabanova')],
  linkedInUrl: 'www.linkedin.com/in/irina-kabanova-716b6358'
};

export const IzzyPugh: Speaker = {
  fullName: 'Izzy Pugh',
  company: 'G=MC2',
  position: 'Chief Product Officer',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Izzy Pugh')],
  linkedInUrl: 'https://www.linkedin.com/in/izzy-pugh-4a3b2b3/'
};

export const JamesHanson: Speaker = {
  fullName: 'James Hanson',
  company: 'Curve Analytics',
  position: 'Managing Partner - Co-Ceo & Co-Founder',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('James Hanson')],
  linkedInUrl: 'https://www.linkedin.com/in/jamesdanielhanson/'
};

export const JenniferPicard: Speaker = {
  fullName: 'Jennifer Picard',
  company: 'Opella Consumer Healthcare',
  position: 'Global Insights Transformation Lead',
  country: 'France',
  avatarUrl: avatars[getAvatarKey('Jennifer Picard')],
  linkedInUrl: 'https://www.linkedin.com/in/jennifermaudpicard/'
};

export const JessicaReiter: Speaker = {
  fullName: 'Jessica Reiter',
  company: 'E. & J. Gallo Winery',
  position: 'Senior Director, Commercial Insights & Strategy',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Jessica Reiter')],
  linkedInUrl: 'https://www.linkedin.com/in/jessicareiter/'
};

export const JoanTan: Speaker = {
  fullName: 'Joan Tan',
  company: 'Bayer Phamaceuticals',
  position: 'VP, Product Team Lead, Reproductive Health',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Joan Tan')],
  linkedInUrl: 'https://www.linkedin.com/in/joan-tan-3790478/'
};

export const JoannaDumont: Speaker = {
  fullName: 'Joanna Dumont',
  company: 'Pladis',
  position: 'VP Global Insights',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Joanna Dumont')],
  linkedInUrl: 'https://www.linkedin.com/in/joanna-dumont'
};

export const JordanCursner: Speaker = {
  fullName: 'Jordan Cursner',
  company: 'Inspire Brands',
  position: 'Senior Director, Consumer Insights and Research',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Jordan Cursner')],
  linkedInUrl: 'https://www.linkedin.com/in/jcusner/'
};

export const JulianPrynn: Speaker = {
  fullName: 'Julian Prynn',
  company: 'BAT',
  position: 'Group Head of Consumer Insights & Foresights',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Julian Prynn')],
  linkedInUrl: 'https://www.linkedin.com/in/julian-prynn/'
};

export const KalindiMehta: Speaker = {
  fullName: 'Kalindi Mehta',
  company: 'Unilever',
  position: 'Chief Market and Enterprise Intelligence Officer',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Kalindi Mehta')],
  linkedInUrl: 'https://www.linkedin.com/in/kalindi-mehta-0401084/'
};

export const KimferFlaneryRye: Speaker = {
  fullName: 'Kimfer Flanery-Rye',
  company: 'Inclusion Equals',
  position: 'Founder, IDEA Culture Practitioner & Leadership Coach',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Kimfer Flanery-Rye')],
  linkedInUrl: 'https://www.linkedin.com/in/kimflaneryrye/'
};

export const LucasHulsebos: Speaker = {
  fullName: 'Lucas Hulsebos',
  company: 'DVJ Research Group',
  position: 'CEO',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Lucas Hulsebos')],
  linkedInUrl: 'https://www.linkedin.com/in/lucas-hulsebos-2101952/'
};

export const MarcelaMelero: Speaker = {
  fullName: 'Marcela Melero',
  company: 'Unilever',
  position: 'Chief Growth Officer Dove Personal Care North America and Dove Masterbrand',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Marcela Melero')],
  linkedInUrl: 'https://www.linkedin.com/in/marcela-melero-10b68229a/'
};

export const MariaGarrido: Speaker = {
  fullName: 'Maria Garrido',
  company: 'Deezer',
  position: 'Chief Marketing Officer',
  country: 'France',
  avatarUrl: avatars[getAvatarKey('Maria Garrido')],
  linkedInUrl: 'https://www.linkedin.com/in/maria-garrido/'
};

export const MariaPaulaCapuzzo: Speaker = {
  fullName: 'Maria Paula Capuzzo',
  company: 'Colgate-Palmolive',
  position: 'Former President, Africa Eurasia Middle East',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Maria Paula Capuzzo')],
  linkedInUrl: 'Maria Paula Capuzzo | LinkedIn'
};

export const MeganWatson: Speaker = {
  fullName: 'Megan Watson',
  company: 'Chobani',
  position: 'Senior Director, Consumer Insights',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Megan Watson')],
  linkedInUrl: 'https://www.linkedin.com/in/megan-watson-sensory/'
};

export const MichaelNevski: Speaker = {
  fullName: 'Michael Nevski',
  company: 'Visa',
  position: 'Director, Global Insights',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Michael Nevski')],
  linkedInUrl: 'https://LinkedIn.com/in/MichaelNevski'
};

export const MyraldaDerks: Speaker = {
  fullName: 'Myralda Derks',
  company: 'L\'Oreal',
  position: 'Chief Consumer & Market Intelligence',
  country: 'France',
  avatarUrl: avatars[getAvatarKey('Myralda Derks')],
  linkedInUrl: 'https://www.linkedin.com/in/myralda-derks-17783a2/'
};

export const NatashaHritzuk: Speaker = {
  fullName: 'Natasha Hritzuk',
  company: 'Warner Bros. Discovery',
  position: 'VP, Head of Corporate Research',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Natasha Hritzuk')],
  linkedInUrl: 'https://www.linkedin.com/in/natasha-hritzuk-abb8343/'
};

export const NathanJamieBates: Speaker = {
  fullName: 'Nathan Jamie Bates',
  company: 'Unilever',
  position: 'Head of Design',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Nathan Jamie Bates')],
  linkedInUrl: 'https://www.linkedin.com/in/nathan-jamie-bates-a306464/'
};

export const NicoStouthart: Speaker = {
  fullName: 'Nico Stouthart',
  company: 'Kantar Consulting',
  position: 'Senior Partner EMEA, USA',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Nico Stouthart')],
  linkedInUrl: 'https://www.linkedin.com/in/nico-stouthart-5455ab/'
};

export const NicoleTudosie: Speaker = {
  fullName: 'Nicole Tudosie',
  company: 'EyeSee',
  position: 'Senior Business Development Director',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Nicole Tudosie')],
  linkedInUrl: 'https://www.linkedin.com/in/nicoletudosie/'
};

export const NihanSahan: Speaker = {
  fullName: 'Nihan Sahan',
  company: 'Unilever',
  position: 'Global Consumer and Market Insight Director of Unilever Food Solutions',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Nihan Sahan')],
  linkedInUrl: 'http://linkedin.com/in/nihan-sahan-eren-2a35703'
};

export const NiteshPriyadarshi: Speaker = {
  fullName: 'Nitesh Priyadarshi',
  company: 'Danone',
  position: 'SVP, Chief Strategic Insights & Analytics Officer',
  country: 'France',
  avatarUrl: avatars[getAvatarKey('Nitesh Priyadarshi')],
  linkedInUrl: 'https://www.linkedin.com/in/niteshpriyadarshi/'
};

export const PamelaForbus: Speaker = {
  fullName: 'Pamela Forbus',
  company: 'Mondelez International',
  position: 'SVP, Global Chief of Insights & Analytics',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Pamela Forbus')],
  linkedInUrl: 'https://www.linkedin.com/in/pamforbus/'
};

export const PaulMcGowan: Speaker = {
  fullName: 'Paul McGowan',
  company: 'G=MC2',
  position: 'Chief Growth Officer',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Paul McGowan')],
  linkedInUrl: 'https://www.linkedin.com/in/paul-mcgowan-88b85a5/?lipi=urn%3Ali%3Apage%3Ad_flagship3_notifications%3BhUyWaFjXR16iLGsom9rE2A%3D%3D'
};

export const PaviGupta: Speaker = {
  fullName: 'Pavi Gupta',
  company: 'Insights Lighthouse',
  position: 'Global Ambassador',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Pavi Gupta')],
  linkedInUrl: 'https://www.LinkedIn.com/in/pavigupta'
};

export const PinakiDutt: Speaker = {
  fullName: 'Pinaki Dutt',
  company: 'Ornua',
  position: 'Global Head, Consumer & Market Knowledge',
  country: 'Ireland',
  avatarUrl: avatars[getAvatarKey('Pinaki Dutt')],
  linkedInUrl: 'https://www.linkedin.com/in/pinakidutt'
};

export const RaniAlHajji: Speaker = {
  fullName: 'Rani Al Hajji',
  company: 'Unilever',
  position: 'Chief Growth and Transformation Officer, Personal Care',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Rani Al Hajji')],
  linkedInUrl: 'https://www.linkedin.com/in/rani-al-hajji/'
};

export const RaquelNavarro: Speaker = {
  fullName: 'Raquel Navarro',
  company: 'Roche',
  position: 'Insights Generator Manager at Portfolio Strategy and Market Analysis, Roche Diabetes Care',
  country: 'Spain',
  avatarUrl: avatars[getAvatarKey('Raquel Navarro')],
  linkedInUrl: 'https://www.linkedin.com/in/raquel-navarro-prieto/'
};

export const RaviDhar: Speaker = {
  fullName: 'Ravi Dhar',
  company: 'Yale University',
  position: 'George Rogers Clark Professor of Management and Marketing, Director of the Yale Center for Customer Insights, and Co-Faculty Leader, Yale Program on Stakeholder Innovation and Management.',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Ravi Dhar')],
  linkedInUrl: 'https://www.linkedin.com/in/ravi-dhar-6776b21/'
};

export const RichardMoore: Speaker = {
  fullName: 'Richard Moore',
  company: 'R Moore Consulting Ltd.',
  position: 'Founder',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Richard Moore')],
  linkedInUrl: 'https://www.linkedin.com/in/richardjamesmoore'
};

export const RobertKitching: Speaker = {
  fullName: 'Robert Kitching',
  company: 'Bolt Insight',
  position: 'General Manager Europe',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Robert Kitching')],
  linkedInUrl: 'https://www.linkedin.com/in/robert-kitching/'
};

export const RossDempsey: Speaker = {
  fullName: 'Ross Dempsey',
  company: 'Stravito',
  position: 'Director of Insight Engagement',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Ross Dempsey')],
  linkedInUrl: 'https://www.linkedin.com/in/ross-dempsey-35b2b835/'
};

export const RyanVerschoor: Speaker = {
  fullName: 'Ryan Verschoor',
  company: 'AB InBev',
  position: 'Global Vice President, Insights & Capabilities',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Ryan Verschoor')],
  linkedInUrl: 'https://www.linkedin.com/in/ryanverschoor/'
};

export const SabrinaGoddenTuma: Speaker = {
  fullName: 'Sabrina Godden-Tuma',
  company: 'Philip Morris International',
  position: 'Director of Creative Services, Global Comms',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Sabrina Godden-Tuma')],
  linkedInUrl: 'https://www.linkedin.com/in/sabrinagodden/'
};

export const SabrinaMucig: Speaker = {
  fullName: 'Sabrina Mucig',
  company: 'Colgate-Palmolive',
  position: 'Brand Experience, Media and Digital Transformation Senior Director - Europe',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Sabrina Mucig')],
  linkedInUrl: 'https://www.linkedin.com/in/sabrinamucig/'
};

export const SarahKling: Speaker = {
  fullName: 'Sarah Kling',
  company: 'Amazon',
  position: 'Sr. UX Researcher and Global Insights Lead, Amazon Devices',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Sarah Kling')],
  linkedInUrl: 'http://linkedin.com/in/sarahkling'
};

export const SergioBenavent: Speaker = {
  fullName: 'Sergio Benavent',
  company: 'Logitech',
  position: 'Senior Consumer Insights Lead & Brand Building Capability',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Sergio Benavent')],
  linkedInUrl: 'https://www.linkedin.com/in/sergio-benavent-75a799?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
};

export const SharonNyandoro: Speaker = {
  fullName: 'Sharon Nyandoro',
  company: 'Coty',
  position: 'Global Strategy & Insights - Fragrances Lead',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Sharon Nyandoro')],
  linkedInUrl: 'https://www.linkedin.com/in/sharon-nyandoro-623a1b28/'
};

export const SherylGorranBrie: Speaker = {
  fullName: 'Sheryl (Gorran) Brie',
  company: 'Behaviorally',
  position: 'Senior Vice President - Product Development',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Sheryl (Gorran) Brie')],
  linkedInUrl: 'https://www.linkedin.com/in/sheryl-brie/'
};

export const SorinPatilinet: Speaker = {
  fullName: 'Sorin Patilinet',
  company: 'Pepsico',
  position: 'Global Marketing Effectiveness & Growth Strategies Innovation',
  country: 'Belgium',
  avatarUrl: avatars[getAvatarKey('Sorin Patilinet')],
  linkedInUrl: 'https://www.linkedin.com/in/patilinet'
};

export const StevePhillips: Speaker = {
  fullName: 'Steve Phillips',
  company: 'Zappi',
  position: 'Founder, Chair and Chief Innovation Officer',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Steve Phillips')],
  linkedInUrl: 'https://www.linkedin.com/in/steve-phillips-2121ab/'
};

export const ThomasMarzano: Speaker = {
  fullName: 'Thomas Marzano',
  company: 'Marzano Consulting',
  position: 'Founder & Agentic Branding Architect',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Thomas Marzano')],
  linkedInUrl: 'https://www.linkedin.com/in/thomasmarzano/?skipRedirect=true'
};

export const ThomasWalker: Speaker = {
  fullName: 'Thomas Walker',
  company: 'eBay',
  position: 'Vice President, Global Consumer Insights',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Thomas Walker')],
  linkedInUrl: 'https://www.linkedin.com/in/thomasdwalkerjr/'
};

export const ThorOlofPhilogne: Speaker = {
  fullName: 'Thor Olof Philogène',
  company: 'Stravito',
  position: 'Founder / CEO',
  country: 'Sweden',
  avatarUrl: avatars[getAvatarKey('Thor Olof Philogène')],
  linkedInUrl: 'https://www.linkedin.com/in/thorolof/'
};

export const TonyCostella: Speaker = {
  fullName: 'Tony Costella',
  company: 'Heineken',
  position: 'Global Commerce AI & Performance Transformation Director',
  country: 'Netherlands',
  avatarUrl: avatars[getAvatarKey('Tony Costella')],
  linkedInUrl: 'https://www.linkedin.com/in/tonycostella/'
};

export const ValentinaTarchinskaya: Speaker = {
  fullName: 'Valentina Tarchinskaya',
  company: 'Colgate-Palmolive',
  position: 'Chief Legal marketing counsel Europe & Africa Eurasia',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Valentina Tarchinskaya')],
  linkedInUrl: 'https://www.linkedin.com/in/valentina-tarchinskaya-92398078/'
};

export const VeraChien: Speaker = {
  fullName: 'Vera Chien',
  company: 'Warner Bros. Discovery',
  position: 'Executive Director, Global Corporate Strategy & Insights',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Vera Chien')],
  linkedInUrl: 'https://www.linkedin.com/in/vchien/'
};

export const VesnaHajnek: Speaker = {
  fullName: 'Vesna Hajnšek',
  company: 'L’OCCITANE Group',
  position: 'Senior CMI manager',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Vesna Hajnšek')],
  linkedInUrl: 'https://www.linkedin.com/in/vesna-hajnsek/'
};

export const VijayRaj: Speaker = {
  fullName: 'Vijay Raj',
  company: 'Frontier Growth Partners',
  position: 'Partner',
  country: 'Singapore',
  avatarUrl: avatars[getAvatarKey('Vijay Raj')],
  linkedInUrl: 'https://www.linkedin.com/in/vijay-raj-25726a41'
};

export const YannMarois: Speaker = {
  fullName: 'Yann Marois',
  company: 'Philip Morris International',
  position: 'Vice President, Global Brands, Growth',
  country: 'Switzerland',
  avatarUrl: avatars[getAvatarKey('Yann Marois')],
  linkedInUrl: 'https://www.linkedin.com/in/yann-marois/'
};

export const YelenaMammadova: Speaker = {
  fullName: 'Yelena Mammadova',
  company: 'Microsoft',
  position: 'Director, AI Transformation Strategy | Workforce & Work Intelligence Products',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Yelena Mammadova')],
  linkedInUrl: 'https://www.linkedin.com/in/yelena-mammadova-ed-d-9bb1b64?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
};

export const JasmineDawson: Speaker = {
  fullName: 'Jasmine Dawson',
  company: 'BBC Studios',
  position: 'SVP Digital',
  country: '',
  avatarUrl: avatars[getAvatarKey('Jasmine Dawson')],
  linkedInUrl: 'https://www.linkedin.com/in/jasminesdawson/'
};

export const SophieBaillyMaitre: Speaker = {
  fullName: 'Sophie Bailly Maitre',
  company: 'Colgate-Palmolive',
  position: 'Senior Vice President Marketing',
  country: '',
  avatarUrl: avatars[getAvatarKey('Sophie Bailly Maitre')],
  linkedInUrl: 'https://www.linkedin.com/in/baillymaitresophie/'
};

export const LouiseLeitsch: Speaker = {
  fullName: 'Louise Leitsch',
  company: 'Appinio',
  position: 'VP Research',
  country: '',
  avatarUrl: avatars[getAvatarKey('Louise Leitsch')],
  linkedInUrl: 'https://www.linkedin.com/in/louise-leitsch-987b21175'
};

export const NamitaMediratta: Speaker = {
  fullName: 'Namita Mediratta',
  company: 'Unilever',
  position: 'Global Insights, Deos',
  country: 'United Kingdom',
  avatarUrl: avatars[getAvatarKey('Namita Mediratta')],
  linkedInUrl: 'https://www.linkedin.com/in/namita-mediratta-534133a'
};

export const RisaDuesing: Speaker = {
  fullName: 'Risa Duesing',
  company: 'Kraft Heinz',
  position: 'Vice President, Global Head of Consumer Insights & Marketing Analytics',
  country: 'United States',
  avatarUrl: avatars[getAvatarKey('Risa Duesing')],
  linkedInUrl: 'https://www.linkedin.com/in/risa-duesing-schwartz-952ab71/'
};

export const ZsuzsannaSzak: Speaker = {
  fullName: 'Zsuzsanna Szak',
  company: 'Henkel',
  position: 'Director Innovation & Communication, Laundry & Home Care Europe',
  country: 'Germany',
  avatarUrl: avatars[getAvatarKey('Zsuzsanna Szak')],
  linkedInUrl: 'https://www.linkedin.com/in/zsuzsanna-szak-581b7216/'
};

// ==================== ALL SPEAKERS ====================
export const speakers: Speaker[] = [
  LiubovRuchinskaya,
  AartiBhaskaran,
  AliciaDean,
  AnastasiaZdoroviak,
  AnnaKepkaOliveira,
  AnneHinz,
  AnuragBanerjee,
  AshishVerma,
  BeatrizVigilanza,
  BegoniaFafian,
  BenBilboul,
  BenStead,
  BesteUsdikenDemir,
  BilgeBalci,
  BronwenAldridge,
  ByronSharp,
  CarleeWolfe,
  ChrisCourtneySmith,
  ChristiKobierecka,
  ClaudiaCalori,
  DanielKim,
  DaraghKelly,
  DrAngadChowdhry,
  ElaineRodrigo,
  EmilyDobbing,
  FennyLeautier,
  FlavioMarcondes,
  FrankBrezout,
  GaelDeTalhouet,
  GilesHadger,
  GiuliaIorio,
  HakanYurdakul,
  InnaMerenkova,
  IremEnginKinyas,
  IrinaKabanova,
  IzzyPugh,
  JamesHanson,
  JenniferPicard,
  JessicaReiter,
  JoanTan,
  JoannaDumont,
  JordanCursner,
  JulianPrynn,
  KalindiMehta,
  KimferFlaneryRye,
  LucasHulsebos,
  MarcelaMelero,
  MariaGarrido,
  MariaPaulaCapuzzo,
  MeganWatson,
  MichaelNevski,
  MyraldaDerks,
  NatashaHritzuk,
  NathanJamieBates,
  NicoStouthart,
  NicoleTudosie,
  NihanSahan,
  NiteshPriyadarshi,
  PamelaForbus,
  PaulMcGowan,
  PaviGupta,
  PinakiDutt,
  RaniAlHajji,
  RaquelNavarro,
  RaviDhar,
  RichardMoore,
  RobertKitching,
  RossDempsey,
  RyanVerschoor,
  SabrinaGoddenTuma,
  SabrinaMucig,
  SarahKling,
  SergioBenavent,
  SharonNyandoro,
  SherylGorranBrie,
  SorinPatilinet,
  StevePhillips,
  ThomasMarzano,
  ThomasWalker,
  ThorOlofPhilogne,
  TonyCostella,
  ValentinaTarchinskaya,
  VeraChien,
  VesnaHajnek,
  VijayRaj,
  YannMarois,
  YelenaMammadova,
  JasmineDawson,
  SophieBaillyMaitre,
  LouiseLeitsch,
  NamitaMediratta,
  RisaDuesing,
  ZsuzsannaSzak,
];
