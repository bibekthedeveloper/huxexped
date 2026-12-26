import { slugify } from "@/lib/legal-text";
import { legal } from "./company";
import type { Clause, LegalDoc, Section } from "./types";

const { brand, legalName, email, address } = legal;
const section = (title: string, ...clauses: Clause[]): Section => ({ id: slugify(title), title, clauses });

export const refundAndCancellation: LegalDoc = {
  slug: "refund-and-cancellation",
  title: "Refund and Cancellation Policy",
  description: `How cancellations, changes and refunds work for trips booked with ${brand}.`,
  version: legal.version,
  effective: legal.effective,
  updated: legal.effective,
  summary: [
    "You can cancel at any time by writing to us. How much you get back depends on how early you tell us.",
    "Some costs, such as issued permits and flights, may not be refundable once paid.",
    "If we cancel for safety or low group numbers, you can choose an alternative trip or a refund.",
    `Approved refunds are paid to your original payment method within ${legal.refundDays} business days.`,
    "This policy does not affect any legal rights you have as a consumer.",
  ],
  sections: [
    section(
      "Purpose and scope",
      `This Refund and Cancellation Policy applies to every booking made with **${legalName}** ("**${brand}**", "**we**", "**us**"). It forms part of the contract between you and us and should be read with our Terms and Conditions. Capitalised words have the meanings given in those Terms.`,
    ),
    section(
      "How to cancel or change a booking",
      `To cancel or change a booking, email ${email} from the address used to book, quoting your booking reference. Phone calls and messages on other platforms are not enough on their own.`,
      `Your cancellation takes effect on the date and time we receive your email, measured in Nepal Time (UTC+5:45). We will confirm receipt in writing. If you do not receive a confirmation within 2 business days, please contact us again.`,
      `The Lead Booker may cancel for the whole group. A traveller may cancel only their own place, and charges apply to that traveller's share of the Trip Price.`,
    ),
    section(
      "Cancellation charges: treks",
      `If you cancel a trek, we keep a cancellation charge based on how many days before the Departure Date we receive your notice. Everything you have paid above that charge is refunded.`,
      {
        table: {
          caption: "Treks",
          head: ["Notice received before the Departure Date", "Cancellation charge (% of Trip Price)"],
          rows: [
            ["[61] days or more", "[30]% (the deposit)"],
            ["[60] to [31] days", "[50]%"],
            ["[30] to [15] days", "[75]%"],
            ["[14] days or fewer, or failure to join the Trip", "100%"],
          ],
        },
      },
    ),
    section(
      "Cancellation charges: climbing expeditions",
      `Expeditions involve permits, equipment and staffing arranged well ahead, so charges start earlier.`,
      {
        table: {
          caption: "Climbing expeditions",
          head: ["Notice received before the Departure Date", "Cancellation charge (% of Trip Price)"],
          rows: [
            ["[90] days or more", "[30]% (the deposit)"],
            ["[89] to [60] days", "[50]%"],
            ["[59] to [30] days", "[75]%"],
            ["[29] days or fewer, or failure to join the Trip", "100%"],
          ],
        },
      },
    ),
    section(
      "Costs that cannot be recovered",
      {
        text: `Whatever the cancellation date, the following may not be refundable once paid or committed on your behalf, and may be deducted even where the table above would otherwise give a higher refund:`,
        items: [
          `trekking and climbing permits, national park and conservation fees, and peak fees, once issued;`,
          `flights and other transport tickets, once issued;`,
          `deposits and prepayments that we cannot recover from lodges, transport and other Local Partners;`,
          `bank, card and currency conversion fees; and`,
          `your travel insurance premium.`,
        ],
      },
      `We will show you, on request, the non-recoverable costs we have incurred.`,
    ),
    section(
      "Changing your booking",
      `You may ask to change your dates or route. If you ask at least ${legal.balanceDays} days before the Departure Date, and subject to availability, we will make the change for a fee of ${legal.amendFee} per booking, plus any extra costs charged by Local Partners.`,
      `Changes requested later are treated as a cancellation and a new booking, and the cancellation charges above apply.`,
      `A change of route or dates may change the Trip Price. We will tell you the new price before you confirm.`,
    ),
    section(
      "Transferring your booking to another person",
      `You may transfer your booking to another person at least 30 days before the Departure Date, for a fee of ${legal.nameChangeFee}, plus any costs charged by airlines or authorities. The new traveller must meet all requirements in our Terms, including health, insurance and documents. You remain responsible for paying the balance of the Trip Price.`,
    ),
    section(
      "Credit instead of a refund",
      `Where we agree, we may offer a credit instead of a refund. A credit is valid for ${legal.creditMonths} months from the date it is issued, applies only to the person named on it, and cannot be exchanged for cash unless the law requires.`,
    ),
    section(
      "Cancellation or changes by us",
      `If we cancel a Trip because the minimum group size is not reached, you may choose an alternative Trip, a credit, or a full refund of all amounts paid.`,
      `If we cancel or end a Trip because of safety concerns or a Force Majeure Event before departure, you may choose an alternative Trip, a credit, or a refund of amounts paid less any non-recoverable costs already incurred for you.`,
      `If a significant change is made before departure, you have the options set out in our Terms.`,
      `We will refund amounts due under this section within ${legal.refundDays} business days of your choice.`,
    ),
    section(
      "Weather, natural events and delays during a Trip",
      `If weather, trail conditions, closures or flight delays change your Trip once it has started, we will do our best to keep you safe and on schedule. No refund is due for services you do not use for these reasons.`,
      `Extra costs caused by delays or changes, such as additional nights, meals or helicopter charters, are not included in the Trip Price and are your responsibility. These are often covered by travel insurance, and we will give you the documents you need to make a claim.`,
    ),
    section(
      "Leaving early, illness and evacuation",
      `If you leave a Trip early, are asked to leave under our Terms, or are evacuated or hospitalised, no refund is due for services you do not use. Please claim on your travel insurance. We will give you the invoices and confirmations needed to support your claim.`,
    ),
    section(
      "How and when refunds are paid",
      `Approved refunds are paid to the original payment method, in the currency you paid, within ${legal.refundDays} business days of approval.`,
      `Bank, card and transfer fees are deducted from the refund. Your bank may take extra time to credit it.`,
      `If you dispute a payment with your bank or card provider without contacting us first, we may be unable to process your refund until the dispute is resolved. Please contact us first.`,
    ),
    section(
      "Complaints and service issues",
      `This policy covers cancellations by choice. If you are unhappy with the service you received, please follow the complaints procedure in our Terms. If we failed to provide a service that we agreed to provide, you may be entitled to a refund or compensation under that procedure and under the law, whatever this policy says.`,
    ),
    section(
      "Your legal rights",
      `Nothing in this policy limits any rights you have under consumer protection law, including the Australian Consumer Law, the New Zealand Consumer Guarantees Act 1993 and Fair Trading Act 1986, and mandatory package travel rules in the European Union and United Kingdom where they apply.`,
    ),
    section(
      "Travel insurance reminder",
      `We strongly recommend that your travel insurance includes cancellation cover, so that you can recover non-refundable amounts if you must cancel for a covered reason. Please check your policy before you book.`,
    ),
    section(
      "Changes to this policy",
      `We may update this policy. Changes apply to bookings made after the effective date. A booking already confirmed stays under the version in force when you booked, unless the change benefits you or the law requires it.`,
    ),
    section("Contact", `${legalName}, ${address}. Email: ${email}.`),
  ],
  history: [{ version: legal.version, date: legal.effective, change: "Initial publication." }],
};