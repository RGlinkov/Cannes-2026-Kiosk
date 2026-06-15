// Partners & sponsors. Logos: drop PNGs into src/assets/sponsors/
// named lowercase without separators (e.g. curveanalytics.png).
import logo from '@/assets/img/logo.svg'
import { simplifyKeys } from './../helpers'
import { Partner } from '@/servises/types';

const logos = simplifyKeys(import.meta.glob('@/assets/img/cannes-2026/sponsors/*.png', {
  import: 'default',
  eager: true
}))

// ==================== PARTNERS ====================
export const partnerTypes: string[] = ['Main sponsor', 'Annual sponsors', 'Premier sponsors', 'Silent sponsors'];

export const getLogoKey = (name: string): string => {
  return name.toLowerCase().replace(/[\.=&\s]/g, '').replace(/[^a-z0-9]/g, '');
};

export const InsightsLighthouse: Partner = {
  name: 'Insights Lighthouse',
  type: '',
  companyUrl: 'https://insights-lighthouse.com/',
  logoUrl: logo
};

export const CurveAnalytics: Partner = {
  name: 'Curve Analytics',
  type: 'Main sponsor',
  companyUrl: 'https://curveanalytics.co.uk/',
  logoUrl: logos[getLogoKey('Curve Analytics')] || ''
};

export const QuiltAI: Partner = {
  name: 'Quilt.AI',
  type: 'Annual sponsors',
  companyUrl: 'https://www.quilt.ai',
  logoUrl: logos[getLogoKey('Quilt.AI')] || ''
};

export const BoltInsights: Partner = {
  name: 'Bolt Insights',
  type: 'Annual sponsors',
  companyUrl: 'https://www.boltinsight.com/',
  logoUrl: logos[getLogoKey('Bolt Insights')] || ''
};

export const GMC2: Partner = {
  name: 'G=MC2',
  type: 'Premier sponsors',
  companyUrl: 'https://www.gmc2.com/',
  logoUrl: logos[getLogoKey('G=MC2')] || ''
};

export const Behaviorally: Partner = {
  name: 'Behaviorally',
  type: 'Premier sponsors',
  companyUrl: 'https://www.behaviorally.com/',
  logoUrl: logos[getLogoKey('Behaviorally')] || ''
};

export const Zappi: Partner = {
  name: 'Zappi',
  type: 'Premier sponsors',
  companyUrl: 'https://www.zappi.io/web/',
  logoUrl: logos[getLogoKey('Zappi')] || ''
};

export const DVJInsights: Partner = {
  name: 'DVJ Insights',
  type: 'Premier sponsors',
  companyUrl: 'https://www.dvj-insights.com/',
  logoUrl: logos[getLogoKey('DVJ Insights')] || ''
};

export const EyeSee: Partner = {
  name: 'EyeSee',
  type: 'Premier sponsors',
  companyUrl: 'https://www.eyesee-research.com/',
  logoUrl: logos[getLogoKey('EyeSee')] || ''
};

export const Appinio: Partner = {
  name: 'Appinio',
  type: 'Premier sponsors',
  companyUrl: 'https://www.appinio.com/en/',
  logoUrl: logos[getLogoKey('Appinio')] || ''
};

export const Stravito: Partner = {
  name: 'Stravito',
  type: 'Premier sponsors',
  companyUrl: 'https://www.stravito.com/',
  logoUrl: logos[getLogoKey('Stravito')] || ''
};

export const Kantar: Partner = {
  name: 'Kantar',
  type: 'Premier sponsors',
  companyUrl: 'https://www.kantar.com/',
  logoUrl: logos[getLogoKey('Kantar')] || ''
};

export const Hotspex: Partner = {
  name: 'Hotspex',
  type: 'Silent sponsors',
  companyUrl: 'https://www.hotspexmedia.com/',
  logoUrl: logos[getLogoKey('Hotspex')] || ''
};

export const Dynata: Partner = {
  name: 'Dynata',
  type: 'Silent sponsors',
  companyUrl: 'https://www.dynata.com/',
  logoUrl: logos[getLogoKey('Dynata')] || ''
};

export const Cint: Partner = {
  name: 'Cint',
  type: 'Silent sponsors',
  companyUrl: 'https://www.cint.com/',
  logoUrl: logos[getLogoKey('Cint')] || ''
};

export const Prelaunch: Partner = {
  name: 'Prelaunch',
  type: 'Silent sponsors',
  companyUrl: 'https://prelaunch.com/',
  logoUrl: logos[getLogoKey('Prelaunch')] || ''
};

export const ElectricTwin: Partner = {
  name: 'Electric Twin',
  type: 'Silent sponsors',
  companyUrl: 'https://www.electrictwin.com/',
  logoUrl: logos[getLogoKey('Electric Twin')] || ''
};

export const DeltaLabs: Partner = {
  name: 'Delta Labs',
  type: 'Silent sponsors',
  companyUrl: 'https://www.delta-labs.ch/',
  logoUrl: logos[getLogoKey('Delta Labs')] || ''
};

export const allPartners: Partner[] = [
  InsightsLighthouse,
  CurveAnalytics,
  QuiltAI,
  BoltInsights,
  GMC2,
  Behaviorally,
  Zappi,
  DVJInsights,
  EyeSee,
  Appinio,
  Stravito,
  Kantar,
  Hotspex,
  Dynata,
  Cint,
  Prelaunch,
  ElectricTwin,
  DeltaLabs,
];
