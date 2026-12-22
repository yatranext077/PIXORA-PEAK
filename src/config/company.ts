export interface CompanyConfig {
  name: string;
  shortName: string;
  tagline: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  websiteUrl: string | null;
  dateOfIncorporation: string;
  cin: string;
  gstNumber: string | null;
  companyPan: string | null;
  registeredAddress: string;
  branchOfficeAddress: string;
  cityRegion: string;
  contactFormEndpoint: string | null;
}

/**
 * Central corporate & configurable company registry for PIXORAPEAK PRIVATE LIMITED.
 * Unprovided statutory identifiers (GST, Company PAN, Official Website URL) remain null
 * and are hidden from public rendering until verified values are supplied.
 */
export const COMPANY_CONFIG: CompanyConfig = {
  name: 'PIXORAPEAK PRIVATE LIMITED',
  shortName: 'PIXORAPEAK',
  tagline: 'Where Innovation Meets Digital Excellence',
  email: 'pixorapeakpvtltdggn@gmail.com',
  phoneDisplay: '+91 74282 17776',
  phoneHref: 'tel:+917428217776',
  websiteUrl: null, // Configurable: add official domain URL when live
  dateOfIncorporation: '25 August 2026',
  cin: 'U62099HR2026PTC149712',
  gstNumber: null, // Configurable: hidden on public site until provided
  companyPan: null, // Configurable: hidden on public site until provided
  registeredAddress:
    '317A, Tower B, Spaze-1, Tech Park, Gurgaon, Gurgaon, Gurgaon, Haryana, India – 122018',
  branchOfficeAddress:
    '317A, Tower B, Spaze-1, Tech Park, Gurgaon, Gurgaon, Gurgaon, Haryana, India – 122018',
  cityRegion: 'Gurugram, Haryana, India',
  contactFormEndpoint: null, // Configurable: wire to backend/API endpoint when provisioned
};
