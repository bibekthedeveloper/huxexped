import { slugify } from "@/lib/legal-text";
import { legal } from "./company";
import type { Clause, LegalDoc, Section } from "./types";

const { brand, legalName, website, email, address, phone, registrationNo, licenceNo } = legal;
const section = (title: string, ...clauses: Clause[]): Section => ({ id: slugify(title), title, clauses });

export const privacyPolicy: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  description: `How ${brand} collects, uses, shares and protects your personal data, and the rights you have over it.`,
  version: legal.version,
  effective: legal.effective,
  updated: legal.effective,
  summary: [
    "We collect only the information we need to answer your enquiry, organise your trip and keep you safe.",
    "We never sell your personal data.",
    "Passport and health details are requested only after you book, and are used for permits, safety and insurance.",
    "You can ask to see, correct or delete your data, or stop marketing, at any time.",
    "We store only essential items in your browser (your chosen currency and an unsent enquiry draft). We do not use advertising cookies.",
  ],
  sections: [
    section(
      "About this policy",
      `This Privacy Policy explains how **${legalName}** ("**${brand}**", "**we**", "**us**" or "**our**") collects, uses, shares and protects personal data when you visit ${website} (the "**Website**"), contact us, make an enquiry, book a trek, climb or other trip with us (a "**Trip**"), or otherwise deal with us.`,
      `For the purposes of data protection law we are the controller (or the equivalent under local law) of the personal data described in this policy.`,
      `This policy should be read together with our Terms and Conditions and our Refund and Cancellation Policy.`,
      `Where the law requires your consent for particular processing, we will ask for it separately and clearly. Using the Website does not by itself amount to consent to anything beyond the essential processing described here.`,
    ),
    section(
      "Who is responsible for your data",
      {
        table: {
          head: ["Item", "Details"],
          rows: [
            ["Company", legalName],
            ["Trading name", brand],
            ["Registered office", address],
            ["Company registration number", registrationNo],
            ["Tourism licence number", licenceNo],
            ["Privacy contact", email],
            ["Telephone", phone],
          ],
        },
      },
      `We have not appointed a data protection officer. Please send all privacy questions and requests to the privacy contact above.`,
      `[EU or UK representative details, if one is required by law.]`,
    ),
    section(
      "Personal data we collect",
      `Depending on how you deal with us, we collect the following categories of personal data.`,
      {
        table: {
          head: ["Category", "What it includes", "When we collect it"],
          rows: [
            ["Enquiry data", "Name, email, phone or WhatsApp number, country, type of trip, route of interest, travel window, group size, experience level and any notes you write.", "When you submit the enquiry form or contact us."],
            ["Booking and traveller data", "Full name as shown in your passport, date of birth, nationality, passport number and expiry date, address, emergency contact, dietary requirements, and equipment sizes where relevant.", "After you book, where needed for permits, visas, accommodation, flights and safety."],
            ["Health and safety data (sensitive)", "Medical conditions, medication, allergies, previous altitude illness, fitness information, insurance details, and records of any illness or incident during a Trip.", "After you book, or during a Trip, where relevant to your safety."],
            ["Payment data", "Amounts, dates, method and references of payments and refunds. Card details are entered with our payment provider, and we do not store full card numbers.", "When you pay a deposit or balance, or receive a refund."],
            ["Communications", "Emails, WhatsApp or text messages, call notes, feedback, reviews and testimonials.", "When you communicate with us."],
            ["Technical data", "IP address, browser type, device, language, pages viewed, date and time of visits, and error logs.", "Automatically, when you use the Website."],
            ["Browser storage", "Your chosen display currency and a temporary draft of an unsent enquiry (see the section on cookies and browser storage).", "Automatically, on your device."],
            ["Photos and media", "Photographs or video of you taken on a Trip, and any photo you choose to send for a testimonial.", "During a Trip, or when you send them to us."],
          ],
        },
      },
      `You are not obliged to give us personal data. However, without some of it we cannot answer your enquiry or provide a Trip. For example, authorities require passport details before they issue trekking and climbing permits.`,
      `Please do not send us personal data about other people (such as members of your group) unless you have their permission and have shown them this policy.`,
    ),
    section(
      "How we collect your data",
      {
        text: `We collect personal data:`,
        items: [
          `directly from you, when you complete a form, email, message or call us, or give us information during a Trip;`,
          `automatically, through the Website and its hosting systems; and`,
          `from third parties, such as the person who booked on your behalf, your insurer or assistance provider, our local partners, and our payment provider.`,
        ],
      },
    ),
    section(
      "Why we use your data and our lawful bases",
      `We use personal data only for specific purposes. Where the GDPR or UK GDPR applies, we rely on the lawful bases set out below.`,
      {
        table: {
          head: ["Purpose", "Examples", "Lawful basis"],
          rows: [
            ["Responding to enquiries and preparing quotes", "Reading your enquiry, suggesting routes, sending an itinerary and price.", "Steps taken at your request before entering a contract; our legitimate interest in responding."],
            ["Providing your Trip", "Taking bookings, arranging guides, porters, permits, lodges and transport, and managing payments.", "Performance of a contract."],
            ["Safety and emergencies", "Assessing fitness, planning acclimatisation, medical advice, evacuation, and contacting your emergency contact.", "Performance of a contract; vital interests; your explicit consent for health data."],
            ["Legal and regulatory duties", "Registering trekkers with authorities, tax and accounting records, and responding to lawful requests.", "Legal obligation."],
            ["Customer service, complaints and claims", "Handling questions, feedback, disputes and insurance claims.", "Performance of a contract; legitimate interests; establishing or defending legal claims."],
            ["Marketing", "Newsletters, offers and departure updates.", "Your consent, or our legitimate interests where the law permits marketing to existing customers. You can opt out at any time."],
            ["Improving and securing the Website", "Fixing errors, monitoring security, preventing spam and fraud.", "Legitimate interests."],
            ["Testimonials and photos", "Publishing your review or photograph.", "Your consent."],
          ],
        },
      },
      `Where we rely on your consent, you may withdraw it at any time. Withdrawal does not affect processing carried out before you withdrew.`,
      `Where we rely on legitimate interests, we balance our interests against your rights and freedoms. You may object to this processing as described in the section on your rights.`,
    ),
    section(
      "Health and other sensitive information",
      `We ask for health information only where it is reasonably necessary for your safety and the safe running of a Trip.`,
      `We process health information only with your explicit consent, which you give when you provide it, or where it is necessary to protect your vital interests (or those of another person) in an emergency.`,
      `Access is limited to people who need it: your guides, our operations team, our medical adviser and, where necessary, emergency, medical, rescue and insurance providers.`,
      `You may withdraw your consent at any time. If you do, we may be unable to take you on a Trip safely.`,
    ),
    section(
      "Marketing and communications",
      `We send marketing by email or message only where you have opted in, or where the law otherwise permits it, for example to existing customers about similar services.`,
      `Every marketing message includes a way to unsubscribe, or you can email us at any time.`,
      `Service messages, such as booking confirmations, safety information and changes to your Trip, are not marketing and will continue.`,
      `We do not buy or rent contact lists.`,
    ),
    section(
      "Cookies, browser storage and similar technologies",
      `The Website uses a small number of first-party items stored on your device. These are listed below.`,
      {
        table: {
          head: ["Name", "Type", "Purpose", "Duration"],
          rows: [
            ["hux-currency", "Local storage (first party)", "Remembers the currency you chose for displaying trip prices.", "Until you clear your browser data."],
            ["hux-enquiry-draft", "Session storage (first party)", "Keeps a draft of your enquiry so you do not lose it if you close the form. Removed when you send the enquiry or close the browser tab.", "Browser session."],
          ],
        },
      },
      `These items are functional: they provide features you have asked for and do not track you across other websites.`,
      `We do not currently use advertising, analytics or social media tracking cookies. If we introduce them, we will ask for your consent where the law requires it and update this section first.`,
      `You can delete stored items at any time through your browser settings. Some features, such as remembering your currency, may then stop working.`,
    ),
    section(
      "Who we share your data with",
      `We do not sell your personal data. We share it only as needed with:`,
      {
        text: `The following recipients:`,
        items: [
          `our local partners, such as guides, porters, lodges and teahouses, drivers, domestic airlines, and helicopter and rescue operators, who need it to deliver your Trip;`,
          `government and regulatory bodies in Nepal, such as immigration, trekking permit, national park and mountaineering authorities, to obtain permits and register trekkers;`,
          `your insurer or assistance provider, and medical providers, where needed for your care or a claim;`,
          `service providers that process data on our instructions, including website hosting [name of hosting provider], email delivery (currently Resend), [payment provider] and [booking or CRM software];`,
          `professional advisers such as lawyers, accountants and auditors;`,
          `authorities, courts and other parties where the law requires it, or to establish, exercise or defend legal claims; and`,
          `a buyer or successor, if our business is sold or reorganised, who will be bound by this policy.`,
        ],
      },
      `Service providers are bound by contract to protect your data and to use it only on our instructions.`,
      `In an emergency, we may share information with your emergency contact and with rescue and medical services to protect your life or health.`,
    ),
    section(
      "Transfers outside your country",
      `We are based in Nepal. Your personal data will be transferred to, stored in and processed in Nepal and in other countries where our service providers operate, which may have different data protection laws from your country.`,
      `Where the GDPR or UK GDPR requires it, we use an appropriate safeguard for transfers, such as standard contractual clauses or the UK International Data Transfer Agreement, or we rely on a lawful exception, such as the transfer being necessary to perform your contract.`,
      `If you are in Australia, we take reasonable steps to ensure overseas recipients handle your information consistently with the Australian Privacy Principles. If you are in New Zealand, we take reasonable steps to ensure comparable safeguards apply.`,
      `You can contact us for more information about the safeguards we use.`,
    ),
    section(
      "How long we keep your data",
      `We keep personal data only for as long as needed for the purposes described in this policy, including legal, accounting and reporting requirements. Typical periods are:`,
      {
        table: {
          head: ["Category", "Retention period"],
          rows: [
            ["Enquiries that do not lead to a booking", "[24] months from our last contact with you."],
            ["Booking, payment and tax records", "[7] years after the Trip, or longer if the law requires."],
            ["Passport and permit details", "[12] months after the Trip, unless the law requires longer."],
            ["Health and medical information", "[12] months after the Trip, unless an incident occurs (see below)."],
            ["Incident, accident and insurance records", "[7] years, or until the period for bringing claims has ended, whichever is longer."],
            ["Marketing subscriptions", "Until you unsubscribe, or [36] months of inactivity."],
            ["Testimonials and photos", "Until you withdraw consent. Material already published or distributed may remain in circulation."],
            ["Website server logs", "[90] days."],
          ],
        },
      },
      `When data is no longer needed, we delete it securely or anonymise it.`,
    ),
    section(
      "How we protect your data",
      {
        text: `We use appropriate technical and organisational measures, including:`,
        items: [
          `encryption of data in transit using HTTPS;`,
          `access controls, so that only people who need data can see it, protected by strong authentication;`,
          `security measures provided by our hosting and email providers;`,
          `confidentiality obligations for staff and partners; and`,
          `regular review of our systems and procedures.`,
        ],
      },
      `No method of transmission or storage is completely secure, and we cannot guarantee absolute security.`,
      `If a personal data breach occurs that is likely to harm you, we will notify you and the relevant authority as the law requires, without undue delay.`,
    ),
    section(
      "Your rights",
      {
        text: `Depending on where you live, you may have the right to:`,
        items: [
          `access the personal data we hold about you;`,
          `have inaccurate data corrected or incomplete data completed;`,
          `have your data erased;`,
          `restrict how we use your data;`,
          `receive your data in a portable format;`,
          `object to our use of your data, including for direct marketing;`,
          `withdraw consent at any time; and`,
          `complain to a data protection authority.`,
        ],
      },
      `**European Economic Area and United Kingdom:** you have the rights above under the GDPR and UK GDPR, and may complain to your local supervisory authority (in the UK, the Information Commissioner's Office).`,
      `**Australia:** under the Privacy Act 1988 you may request access to, and correction of, your personal information. If we cannot resolve a complaint, you may contact the Office of the Australian Information Commissioner.`,
      `**New Zealand:** under the Privacy Act 2020 you may request access to, and correction of, your personal information, and complain to the Office of the Privacy Commissioner.`,
      `**Nepal:** you have the rights provided by the Privacy Act, 2075 (2018) and other applicable Nepalese law.`,
      `**United States:** residents of some states have rights to know, correct and delete their personal information. We do not sell personal information or share it for cross-context behavioural advertising.`,
      `To exercise a right, email us at ${email}. We may need to verify your identity first. We will respond within one month, or within any other period the law requires. We do not charge a fee unless a request is clearly unfounded or excessive.`,
      `We may decline a request where the law allows, for example where it would affect another person's rights or we must keep the data by law. We will explain our reasons.`,
    ),
    section(
      "Children",
      `The Website is not directed at children under 16, and we do not knowingly collect their data through it.`,
      `People under 18 may travel with us only where a parent or legal guardian makes the booking and gives consent. We collect a minor's personal data only from their parent or guardian, who may access or delete it on the child's behalf.`,
    ),
    section(
      "Automated decisions",
      `We do not make decisions about you based solely on automated processing that produce legal or similarly significant effects.`,
    ),
    section(
      "Third-party websites and services",
      `The Website may link to other websites and services, such as maps, airlines or social media. We are not responsible for their privacy practices, so please read their policies.`,
      `If you contact us through WhatsApp or another messaging service, that provider processes your messages under its own terms and privacy policy.`,
    ),
    section(
      "Changes to this policy",
      `We may update this policy from time to time. The version number and effective date at the top show when it last changed, and the version history at the end records each change.`,
      `If we make a material change, we will publish a notice on the Website and, where we hold your email address and the law requires it, tell you by email. Earlier versions are available on request.`,
    ),
    section(
      "Contact and complaints",
      `For any question about this policy or your personal data, contact us at ${email} or write to ${legalName}, ${address}.`,
      `We aim to acknowledge your message within [5] working days and to resolve it within one month.`,
      `You may also complain to a data protection authority at any time. We would appreciate the chance to address your concern first.`,
    ),
  ],
  history: [{ version: legal.version, date: legal.effective, change: "Initial publication." }],
};