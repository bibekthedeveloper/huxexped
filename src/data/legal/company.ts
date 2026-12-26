import { contact } from "@/data/contact";

export const legal = {
  // Set to true ONLY after a qualified lawyer has reviewed the documents AND every [placeholder] is filled.
  // While false: pages show a draft notice and placeholders are highlighted.
  // When true: the build fails if any [placeholder] remains.
  reviewed: false,

  brand: "HUX-EXPED",
  legalName: "[Registered company name]",
  registrationNo: "[Company registration number]",
  taxNo: "[PAN or VAT number]",
  licenceNo: "[Tourism or trekking agency licence number]",
  address: "[Registered office address], Nepal",
  email: contact.email,
  phone: "[Phone number]",
  website: "[https://your-domain.com]",
  governingLaw: "the laws of Nepal",
  courts: "the courts of Kathmandu, Nepal",
  version: "1.0",
  effective: "2027-01-01", // update to your real publication date

  // Business rules: every value below must be confirmed with the client
  quoteValidDays: "[14]",
  deposit: "[30]%",
  balanceDays: "[60]",
  priceIncreaseCap: "[8]%",
  minGroupNoticeTrek: "[30]",
  minGroupNoticeExpedition: "[45]",
  complaintDays: "[28]",
  refundDays: "[14]",
  creditMonths: "[12]",
  amendFee: "[USD 50]",
  nameChangeFee: "[USD 50]",
  porterKg: "[15]",
} as const;