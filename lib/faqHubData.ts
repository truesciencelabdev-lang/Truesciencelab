// Single source of truth for the True Science Lab FAQ Hub
// Contains all 7 categories (50 questions + 5 reference assets = 55 ### headings)
// Verbatim copy from approved source

export interface FaqItem {
  id: string;
  question: string;
  paragraphs: string[];
  plainAnswer: string;
}

export interface FaqAssetStage {
  label: string;
  body: string;
  flag?: string;
}

export interface FaqAssetRow {
  label: string;
  body: string;
  flag?: string;
}

export interface FaqTimelineRow {
  label: string;
  date: string;
  event: string;
  changed: string;
  notChanged: string;
  source: string;
}

export interface FaqAsset {
  id: string;
  title: string;
  type: "stages" | "rows" | "timeline";
  stages?: FaqAssetStage[];
  rows?: FaqAssetRow[];
  timelineRows?: FaqTimelineRow[];
  closingLine?: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  intro: string;
  asset: FaqAsset | null;
  items: FaqItem[];
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    "id": "trust-and-legitimacy",
    "title": "Research supply only",
    "intro": "What a research-only supplier sells, which laboratory uses are allowed, and where the line with licensed medical care sits.",
    "asset": null,
    "items": [
      {
        "id": "what-is-the-difference-between-a-research-peptide-supplier-and-a-clinical-peptide-provider",
        "question": "How does a research peptide supplier differ from a licensed medical provider?",
        "paragraphs": [
          "True Science Lab supplies compounds for in-vitro experiments, biochemical assays, receptor studies and analytical calibration. We have no clinic, no patients and no prescribers. Medical providers treat people under separate laws. Buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers.",
          "Research grade means made and tested for laboratory work. Pharmaceutical grade means manufactured under GMP and approved by a regulator for clinical use. They are never interchangeable. Nothing from True Science Lab may be given to humans or animals by any route.",
          "From us, a laboratory gets sealed vials and analytical data. Published certificates are on the Certificates page; for any other lot, send us the lot number. A medical provider diagnoses and prescribes. We do neither, and nobody on our support team can advise on treatment.",
          "Search engines sometimes list medical practices beside laboratory suppliers, so the two are easy to mix up. Check what a site actually provides. We provide research materials and analytical data, and no medical service.",
          "A warning sign is easy to spot. No research supplier should recommend amounts for a person, treatment plans or health results, and you will find none of that here. The whole True Science Lab catalog is for in-vitro laboratory research, never for human or veterinary use."
        ],
        "plainAnswer": "True Science Lab supplies compounds for in-vitro experiments, biochemical assays, receptor studies and analytical calibration. We have no clinic, no patients and no prescribers. Medical providers treat people under separate laws. Buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. Research grade means made and tested for laboratory work. Pharmaceutical grade means manufactured under GMP and approved by a regulator for clinical use. They are never interchangeable. Nothing from True Science Lab may be given to humans or animals by any route. From us, a laboratory gets sealed vials and analytical data. Published certificates are on the Certificates page; for any other lot, send us the lot number. A medical provider diagnoses and prescribes. We do neither, and nobody on our support team can advise on treatment. Search engines sometimes list medical practices beside laboratory suppliers, so the two are easy to mix up. Check what a site actually provides. We provide research materials and analytical data, and no medical service. A warning sign is easy to spot. No research supplier should recommend amounts for a person, treatment plans or health results, and you will find none of that here. The whole True Science Lab catalog is for in-vitro laboratory research, never for human or veterinary use."
      }
    ]
  },
  {
    "id": "ordering-and-payments",
    "title": "Pricing and discounts",
    "intro": "How volume quotes, multi-vial kits, the single-use military code and free US standard shipping apply.",
    "asset": null,
    "items": [
      {
        "id": "do-you-offer-bulk-wholesale-or-discount-pricing",
        "question": "Are bulk, wholesale or military prices available?",
        "paragraphs": [
          "Yes, by three routes. Larger and repeat laboratory orders can be quoted individually. Eligible researchers who are service members, veterans, spouses or dependents can request a single-use 25% code for one order. US standard shipping is free once the products in an order reach $300.",
          "Send the compounds and quantities through the [contact form](/contact-us), and our team replies with a written quote. Each volume order is priced individually. Tell us how often your laboratory expects to reorder, so the quote can reflect it.",
          "For several vials of one compound, check its product page for a 5-vial or 10-vial kit. Prices are shown there.",
          "Apply through the [military discount page](/military-discount). Our support team reviews the ID photo by email and replies within 1–2 business days. The photo is not saved on this website."
        ],
        "plainAnswer": "Yes, by three routes. Larger and repeat laboratory orders can be quoted individually. Eligible researchers who are service members, veterans, spouses or dependents can request a single-use 25% code for one order. US standard shipping is free once the products in an order reach $300. Send the compounds and quantities through the contact form, and our team replies with a written quote. Each volume order is priced individually. Tell us how often your laboratory expects to reorder, so the quote can reflect it. For several vials of one compound, check its product page for a 5-vial or 10-vial kit. Prices are shown there. Apply through the military discount page. Our support team reviews the ID photo by email and replies within 1–2 business days. The photo is not saved on this website."
      }
    ]
  },
  {
    "id": "shipping-and-delivery",
    "title": "Delivery and tracking",
    "intro": "We dispatch 1–3 business days after payment clears, Monday to Friday, excluding US federal holidays. Vials travel in insulated packaging with cooling gel packs, inside a plain outer box, and we email a tracking link when the parcel ships. The answers below cover delivery times, destinations, address corrections, customs, and what we do when a parcel is late, damaged or lost.",
    "asset": {
      "id": "how-an-order-moves",
      "title": "Stages of an order",
      "type": "stages",
      "stages": [
        {
          "label": "Stage 1. Payment clears.",
          "body": "We send a secure Stripe payment link after you order. Once payment clears, the order is queued for checks and dispatch."
        },
        {
          "label": "Stage 2. Dispatch window.",
          "body": "Catalog orders leave 1–3 business days after payment clears, Monday to Friday. Custom synthesis orders follow the schedule in their quote."
        },
        {
          "label": "Stage 3. Packing.",
          "body": "Sealed vials ship in insulated packaging with cooling gel packs. The outside of the parcel is plain and shows no compound names."
        },
        {
          "label": "Stage 4. Tracking link.",
          "body": "We email a tracking link when the parcel ships. The same link appears in your account under Orders."
        },
        {
          "label": "Stage 5. Delivery.",
          "body": "Standard service takes 2–4 business days in the contiguous US, and express takes 1–2. Choose either at checkout. Tracked carriers such as FedEx and UPS deliver."
        },
        {
          "label": "Stage 6. Arrival.",
          "body": "Move sealed lyophilized vials to a laboratory freezer at −20°C promptly on arrival."
        },
        {
          "label": "Stage 7. Damage or error.",
          "body": "Email orders@truesciencelab.com with photos within 7 calendar days of delivery about damaged, missing or wrong items."
        },
        {
          "label": "Stage 8. Lost parcel.",
          "body": "After 5 business days without tracking movement, ask us for a carrier trace. A verified lost parcel is replaced free."
        }
      ]
    },
    "items": [
      {
        "id": "how-long-does-shipping-take",
        "question": "When will my order arrive?",
        "paragraphs": [
          "Allow 1–3 business days after payment clears for your order to leave us, Monday to Friday, excluding US federal holidays. Within the contiguous US, standard delivery then takes 2–4 business days and express takes 1–2. Standard US shipping is free when products total $300 or more. A custom synthesis order has its own timeline, given in the quotation.",
          "These are estimates, and weather or a carrier backlog can add time. The delivery options and their cost are shown at checkout before you place the order.",
          "The wait has two parts. The first runs from cleared payment to dispatch and is in our hands. The second starts when the carrier collects the parcel, so the service you pick at checkout sets its length."
        ],
        "plainAnswer": "Allow 1–3 business days after payment clears for your order to leave us, Monday to Friday, excluding US federal holidays. Within the contiguous US, standard delivery then takes 2–4 business days and express takes 1–2. Standard US shipping is free when products total $300 or more. A custom synthesis order has its own timeline, given in the quotation. These are estimates, and weather or a carrier backlog can add time. The delivery options and their cost are shown at checkout before you place the order. The wait has two parts. The first runs from cleared payment to dispatch and is in our hands. The second starts when the carrier collects the parcel, so the service you pick at checkout sets its length."
      },
      {
        "id": "when-will-i-get-my-tracking-number-what-if-my-tracking-isnt-updating",
        "question": "When is my tracking link sent, and what if it stops updating?",
        "paragraphs": [
          "The link is emailed when your order ships, which is normally 1–3 business days after payment clears. You can also open the order in your account to find it there. If that window has passed and neither place shows a link, send us your order number.",
          "A newly sent link may show nothing until the carrier first scans the parcel. Later gaps of a day or two are common, especially across weekends and holidays.",
          "If nothing has moved for 5 business days, write to us through the [contact form](/contact-us) with your order number. We open a carrier trace, and a parcel verified as lost is replaced free of charge."
        ],
        "plainAnswer": "The link is emailed when your order ships, which is normally 1–3 business days after payment clears. You can also open the order in your account to find it there. If that window has passed and neither place shows a link, send us your order number. A newly sent link may show nothing until the carrier first scans the parcel. Later gaps of a day or two are common, especially across weekends and holidays. If nothing has moved for 5 business days, write to us through the contact form with your order number. We open a carrier trace, and a parcel verified as lost is replaced free of charge."
      },
      {
        "id": "how-discreet-is-the-packaging",
        "question": "How are orders packaged?",
        "paragraphs": [
          "Each order goes out in a plain outer box that carries no compound names. Inside, sealed vials sit in insulated packaging with cooling gel packs that limit heat in transit. The shipping label gives the carrier the delivery details it needs.",
          "Check the contents at your receiving dock, then move lyophilized vials to the laboratory freezer. Record the lot number from each label, since certificates are searched by it."
        ],
        "plainAnswer": "Each order goes out in a plain outer box that carries no compound names. Inside, sealed vials sit in insulated packaging with cooling gel packs that limit heat in transit. The shipping label gives the carrier the delivery details it needs. Check the contents at your receiving dock, then move lyophilized vials to the laboratory freezer. Record the lot number from each label, since certificates are searched by it."
      },
      {
        "id": "my-package-is-delayed-is-it-considered-late",
        "question": "When should I report a delayed delivery?",
        "paragraphs": [
          "Report it when tracking has shown no movement for 5 business days. Use the [contact form](/contact-us) and include your order number so we can open a trace with the carrier. A shorter pause is usually ordinary transit, and weekends and US federal holidays do not count as business days.",
          "Count from the last scan, not from the order date. After dispatch, standard delivery takes 2–4 business days within the contiguous US.",
          "The trace settles what happens next. If the carrier finds the parcel, delivery continues; if it is verified lost, we send a free replacement."
        ],
        "plainAnswer": "Report it when tracking has shown no movement for 5 business days. Use the contact form and include your order number so we can open a trace with the carrier. A shorter pause is usually ordinary transit, and weekends and US federal holidays do not count as business days. Count from the last scan, not from the order date. After dispatch, standard delivery takes 2–4 business days within the contiguous US. The trace settles what happens next. If the carrier finds the parcel, delivery continues; if it is verified lost, we send a free replacement."
      },
      {
        "id": "my-package-arrived-damaged-or-with-missing-or-wrong-items-what-do-i-do",
        "question": "How do I report damaged, missing or incorrect items in my order?",
        "paragraphs": [
          "Email orders@truesciencelab.com within 7 calendar days of delivery. Give the order number, a short summary and clear photos. The [contact form](/contact-us) cannot take files, so send the pictures by email. After we confirm the problem, you receive a free replacement or a full refund.",
          "Photograph the vial label with its lot number, the packing material and the outer box, including any dents or leaks. Those pictures let us compare what arrived with what was packed.",
          "Improper storage or handling after delivery is not covered, and opened or reconstituted vials can never be returned. The [refund policy](/refund-policy) lists every exclusion."
        ],
        "plainAnswer": "Email orders@truesciencelab.com within 7 calendar days of delivery. Give the order number, a short summary and clear photos. The contact form cannot take files, so send the pictures by email. After we confirm the problem, you receive a free replacement or a full refund. Photograph the vial label with its lot number, the packing material and the outer box, including any dents or leaks. Those pictures let us compare what arrived with what was packed. Improper storage or handling after delivery is not covered, and opened or reconstituted vials can never be returned. The refund policy lists every exclusion."
      },
      {
        "id": "do-peptides-need-cold-or-ice-pack-shipping",
        "question": "Are orders packed with cooling gel packs?",
        "paragraphs": [
          "Yes. Vials go into insulated packaging with cooling gel packs, whichever delivery service you choose. The gel packs limit heat exposure on the way; they do not hold a fixed temperature. On arrival, move sealed lyophilized vials promptly to a laboratory freezer at −20°C.",
          "Dry powder holds up better than a solution because little water is left to drive breakdown. Sealed lyophilized vials normally tolerate a few days at ambient temperature.",
          "Ask your receiving dock to expect the parcel. Gel packs lose their cooling over time, so a box left unopened over a weekend protects the vials less."
        ],
        "plainAnswer": "Yes. Vials go into insulated packaging with cooling gel packs, whichever delivery service you choose. The gel packs limit heat exposure on the way; they do not hold a fixed temperature. On arrival, move sealed lyophilized vials promptly to a laboratory freezer at −20°C. Dry powder holds up better than a solution because little water is left to drive breakdown. Sealed lyophilized vials normally tolerate a few days at ambient temperature. Ask your receiving dock to expect the parcel. Gel packs lose their cooling over time, so a box left unopened over a weekend protects the vials less."
      },
      {
        "id": "what-happens-if-my-package-is-lost-when-do-you-reship-or-refund",
        "question": "What is the rule for a parcel that is lost in transit?",
        "paragraphs": [
          "Use the [contact form](/contact-us) once tracking has not moved for 5 business days, and give your order number. We open a carrier trace. When the loss is verified, we send a free replacement. If the parcel turns up damaged instead, email photos within 7 calendar days of delivery for a free replacement or a full refund.",
          "Before you write, look at the last scan and check the delivery address on your order. A receiving dock or mail room may have signed for it.",
          "You do not need to order again or pay again while a trace is open. We deal with the carrier and write to you with the outcome."
        ],
        "plainAnswer": "Use the contact form once tracking has not moved for 5 business days, and give your order number. We open a carrier trace. When the loss is verified, we send a free replacement. If the parcel turns up damaged instead, email photos within 7 calendar days of delivery for a free replacement or a full refund. Before you write, look at the last scan and check the delivery address on your order. A receiving dock or mail room may have signed for it. You do not need to order again or pay again while a trace is open. We deal with the carrier and write to you with the outcome."
      },
      {
        "id": "do-you-ship-internationally-do-you-ship-to-my-state",
        "question": "Which US states and other countries do you ship to?",
        "paragraphs": [
          "We ship from the United States to all 50 states and to selected other countries where export rules allow. Carriers need a street address, so we cannot deliver to P.O. boxes. If you are unsure whether your laboratory's location is served, ask us before you place the order.",
          "Free standard shipping applies to US orders with $300 or more of products. Orders to other countries pay the shipping cost shown at checkout.",
          "Outside the United States, the buyer pays any customs duties, import taxes and brokerage fees. The buyer must also confirm that local law permits importing research chemicals. Delays from customs inspections are not refundable."
        ],
        "plainAnswer": "We ship from the United States to all 50 states and to selected other countries where export rules allow. Carriers need a street address, so we cannot deliver to P.O. boxes. If you are unsure whether your laboratory's location is served, ask us before you place the order. Free standard shipping applies to US orders with $300 or more of products. Orders to other countries pay the shipping cost shown at checkout. Outside the United States, the buyer pays any customs duties, import taxes and brokerage fees. The buyer must also confirm that local law permits importing research chemicals. Delays from customs inspections are not refundable."
      },
      {
        "id": "can-i-change-my-shipping-address-after-ordering",
        "question": "Can the delivery address be corrected later?",
        "paragraphs": [
          "Write to us through the [contact form](/contact-us) as soon as you notice the mistake, and include your order number. We can try to correct the address while the order is still unpacked. Packing may begin the next business day after payment clears.",
          "After dispatch, only the carrier can redirect a parcel, and it may not offer that for every service. Delays caused by a wrong address at checkout are not refundable.",
          "If you no longer need the order, ask us to cancel it. Cancellation brings a full refund until the order is packed, under the [refund policy](/refund-policy)."
        ],
        "plainAnswer": "Write to us through the contact form as soon as you notice the mistake, and include your order number. We can try to correct the address while the order is still unpacked. Packing may begin the next business day after payment clears. After dispatch, only the carrier can redirect a parcel, and it may not offer that for every service. Delays caused by a wrong address at checkout are not refundable. If you no longer need the order, ask us to cancel it. Cancellation brings a full refund until the order is packed, under the refund policy."
      }
    ]
  },
  {
    "id": "product-quality-and-coas",
    "title": "Purity testing and COAs",
    "intro": "An independent third-party laboratory tests a sample from each lot by RP-HPLC for purity and ESI-MS for molecular mass. Published certificates can be searched by compound or lot number on the Certificates page, with no account. The answers here explain what each figure on a certificate means, where its limits are, how the two product grades differ, and what to send us when a certificate is not listed.",
    "asset": {
      "id": "what-a-certificate-of-analysis-does-and-does-not-prove",
      "title": "The scope and limits of a Certificate of Analysis",
      "type": "rows",
      "rows": [
        {
          "label": "No. 1. Mass.",
          "body": "ESI-MS checks that the measured molecular mass matches the expected mass for the compound. A match does not prove the order of amino acids, nor any biological activity."
        },
        {
          "label": "No. 2. HPLC.",
          "body": "RP-HPLC purity is the main peak's share of the total peak area, given as a percentage. Water, salts and net peptide content are outside that figure, and so is sterility. Two vials with equal purity can hold different peptide amounts."
        },
        {
          "label": "No. 3. Target and result.",
          "body": "The release specification is a target set before testing: ≥99% by HPLC. The result is the figure on the certificate, measured on a sample from that lot. Read them separately, and do not carry one lot's result over to another."
        },
        {
          "label": "No. 4. Sterility.",
          "body": "Not covered. A certificate does not report sterility or endotoxin, and a high HPLC figure says nothing about either. If a cell-based assay depends on one of them, order that test separately."
        },
        {
          "label": "No. 5. Lot.",
          "body": "The lot number printed on the vial label should match the one on the certificate. That match ties a result to the material on your bench. Search the Certificates page by lot number, and if yours is not listed, send it to us. File the number with your order number and a copy of the certificate in your records."
        },
        {
          "label": "No. 6. Date.",
          "body": "The analysis date shows when the sample was tested. Later storage and handling can change a peptide without appearing here."
        }
      ]
    },
    "items": [
      {
        "id": "are-your-peptides-third-party-tested",
        "question": "Who tests your research peptides?",
        "paragraphs": [
          "An independent third-party laboratory, using a sample from each lot. RP-HPLC measures purity and ESI-MS measures molecular mass. A certificate lists the product name, lot number, HPLC purity, mass result and analysis date. Published ones are on the Certificates page; ask us about any other lot.",
          "Each method covers a gap in the other. ESI-MS compares the measured mass with the mass expected for the compound. RP-HPLC separates the sample and shows how large the main peak is beside any impurities the detector can see."
        ],
        "plainAnswer": "An independent third-party laboratory, using a sample from each lot. RP-HPLC measures purity and ESI-MS measures molecular mass. A certificate lists the product name, lot number, HPLC purity, mass result and analysis date. Published ones are on the Certificates page; ask us about any other lot. Each method covers a gap in the other. ESI-MS compares the measured mass with the mass expected for the compound. RP-HPLC separates the sample and shows how large the main peak is beside any impurities the detector can see."
      },
      {
        "id": "what-does-99-purity-actually-mean",
        "question": "How should 99% purity be read?",
        "paragraphs": [
          "On an HPLC trace, each substance the detector sees appears as a peak. Purity is the main peak's share of the combined area, so 99% means all other visible peaks add up to about 1%. Our release specification is ≥99% by HPLC. The figure on the certificate is the result for that lot.",
          "A specification is decided before any testing. A result comes from one measurement on one sample. When you compare suppliers, ask for the result and the lot number it belongs to, because a specification printed in a catalog cannot tell you what was measured.",
          "HPLC purity leaves out water, salts and net peptide content. It is also not a sterility test and not a safety finding. No purity figure, however high, makes a research compound suitable for use in humans or animals, and none of ours may be used that way."
        ],
        "plainAnswer": "On an HPLC trace, each substance the detector sees appears as a peak. Purity is the main peak's share of the combined area, so 99% means all other visible peaks add up to about 1%. Our release specification is ≥99% by HPLC. The figure on the certificate is the result for that lot. A specification is decided before any testing. A result comes from one measurement on one sample. When you compare suppliers, ask for the result and the lot number it belongs to, because a specification printed in a catalog cannot tell you what was measured. HPLC purity leaves out water, salts and net peptide content. It is also not a sterility test and not a safety finding. No purity figure, however high, makes a research compound suitable for use in humans or animals, and none of ours may be used that way."
      },
      {
        "id": "what-is-the-difference-between-hplc-and-mass-spectrometry",
        "question": "How do HPLC and mass spectrometry differ?",
        "paragraphs": [
          "HPLC sorts a sample into its parts and shows how much of the total peak area belongs to the main one. Mass spectrometry measures the molecules and compares the answer with the expected mass. An independent laboratory runs RP-HPLC and ESI-MS on a sample from each lot.",
          "Using both closes an obvious gap. A wrong compound could still show 99% purity on a chromatogram, and only its mass would give it away. A correct mass, on the other hand, says nothing about how much impurity is present.",
          "Sterility, endotoxin and water content need their own tests. So does any question about how a compound behaves in your assay."
        ],
        "plainAnswer": "HPLC sorts a sample into its parts and shows how much of the total peak area belongs to the main one. Mass spectrometry measures the molecules and compares the answer with the expected mass. An independent laboratory runs RP-HPLC and ESI-MS on a sample from each lot. Using both closes an obvious gap. A wrong compound could still show 99% purity on a chromatogram, and only its mass would give it away. A correct mass, on the other hand, says nothing about how much impurity is present. Sterility, endotoxin and water content need their own tests. So does any question about how a compound behaves in your assay."
      },
      {
        "id": "are-your-coas-batch-specific",
        "question": "Is a COA lot-specific?",
        "paragraphs": [
          "Yes. A certificate belongs to one lot of one product, and the lot number on it should match your vial label. Published certificates are on the Certificates page, searchable by compound or lot number without an account. For a lot you cannot find there, send us the number.",
          "Save a copy with your laboratory records when you find the right certificate. Method reports and audits often come months later, when the original vial may be gone."
        ],
        "plainAnswer": "Yes. A certificate belongs to one lot of one product, and the lot number on it should match your vial label. Published certificates are on the Certificates page, searchable by compound or lot number without an account. For a lot you cannot find there, send us the number. Save a copy with your laboratory records when you find the right certificate. Method reports and audits often come months later, when the original vial may be gone."
      },
      {
        "id": "how-do-i-know-the-coa-matches-the-vial-i-received",
        "question": "How do I match a COA to my vial?",
        "paragraphs": [
          "Compare the lot number on the vial label with the lot number on the certificate. They should be identical, character for character. Then check that the product name agrees too. If either one differs, set the vial aside and contact us before using it.",
          "To find the right document, open the Certificates page and search by lot number or compound name. Published certificates can be read without an account. If your lot is not listed, send us the number exactly as printed, together with your order number. Our team will tell you which documents are available for it."
        ],
        "plainAnswer": "Compare the lot number on the vial label with the lot number on the certificate. They should be identical, character for character. Then check that the product name agrees too. If either one differs, set the vial aside and contact us before using it. To find the right document, open the Certificates page and search by lot number or compound name. Published certificates can be read without an account. If your lot is not listed, send us the number exactly as printed, together with your order number. Our team will tell you which documents are available for it."
      },
      {
        "id": "how-do-i-verify-a-coa",
        "question": "How do I check a COA?",
        "paragraphs": [
          "Read five fields: product name, lot number, HPLC purity, mass spectrometry result and analysis date. The name and lot number must match your vial. Compare the purity figure with the ≥99% release specification, and the measured mass with the expected mass.",
          "You can calculate the expected mass from the sequence or formula and compare it yourself. ESI-MS ions often carry several charges, so compare masses, not m/z values. If a clear difference remains, send us the lot number.",
          "If the lot you hold is not on the Certificates page, contact us and quote the number on the label. We will tell you which documents are available."
        ],
        "plainAnswer": "Read five fields: product name, lot number, HPLC purity, mass spectrometry result and analysis date. The name and lot number must match your vial. Compare the purity figure with the ≥99% release specification, and the measured mass with the expected mass. You can calculate the expected mass from the sequence or formula and compare it yourself. ESI-MS ions often carry several charges, so compare masses, not m/z values. If a clear difference remains, send us the lot number. If the lot you hold is not on the Certificates page, contact us and quote the number on the label. We will tell you which documents are available."
      },
      {
        "id": "what-is-an-acceptable-purity-level-for-research-peptides",
        "question": "What HPLC purity does a peptide assay need?",
        "paragraphs": [
          "That is set by your method. A quantitative assay or a calibration standard usually needs higher purity than a first qualitative screen, because small impurities can shift the reading. Our release specification is ≥99% by HPLC. Set the limit in your own protocol, then compare it with the result on the lot's certificate.",
          "Purity and quantity are separate questions. HPLC purity compares peaks with one another. Net peptide content compares the peptide with everything else in the vial, including water, counterions and leftover solvent, so it is usually the lower of the two figures.",
          "If exact concentration matters, have net peptide content measured separately, for example by amino acid analysis. An HPLC figure alone cannot correct the concentration of a stock solution."
        ],
        "plainAnswer": "That is set by your method. A quantitative assay or a calibration standard usually needs higher purity than a first qualitative screen, because small impurities can shift the reading. Our release specification is ≥99% by HPLC. Set the limit in your own protocol, then compare it with the result on the lot's certificate. Purity and quantity are separate questions. HPLC purity compares peaks with one another. Net peptide content compares the peptide with everything else in the vial, including water, counterions and leftover solvent, so it is usually the lower of the two figures. If exact concentration matters, have net peptide content measured separately, for example by amino acid analysis. An HPLC figure alone cannot correct the concentration of a stock solution."
      },
      {
        "id": "can-i-send-a-sample-for-independent-testing-myself",
        "question": "May our lab have a vial tested independently?",
        "paragraphs": [
          "Yes. Any laboratory you choose may analyze the material you bought. Pick one that runs RP-HPLC and mass spectrometry on peptides, and give it a sealed vial with the lot number. Two laboratories seldom agree to the last decimal, so look at the size of the difference. An opened vial cannot be returned.",
          "Column type, gradient, detection wavelength and sample preparation all influence an HPLC result. Storage before the test matters as well, above all when the peptide has already spent time in solution.",
          "If the results clearly disagree, send your order number and lot number through the [contact form](/contact-us), and we will ask for the report. Damaged, missing or wrong items must be reported within 7 calendar days of delivery under the [refund policy](/refund-policy)."
        ],
        "plainAnswer": "Yes. Any laboratory you choose may analyze the material you bought. Pick one that runs RP-HPLC and mass spectrometry on peptides, and give it a sealed vial with the lot number. Two laboratories seldom agree to the last decimal, so look at the size of the difference. An opened vial cannot be returned. Column type, gradient, detection wavelength and sample preparation all influence an HPLC result. Storage before the test matters as well, above all when the peptide has already spent time in solution. If the results clearly disagree, send your order number and lot number through the contact form, and we will ask for the report. Damaged, missing or wrong items must be reported within 7 calendar days of delivery under the refund policy."
      },
      {
        "id": "what-is-the-difference-between-research-grade-and-pharmaceutical-grade-peptides",
        "question": "How do research-grade and pharmaceutical-grade peptides differ?",
        "paragraphs": [
          "The two grades are never interchangeable. A pharmaceutical-grade product is manufactured under GMP and approved by a regulator for clinical use. A research-grade compound is made and tested for laboratory work only. Our catalog is research grade and must never be given to humans or animals.",
          "Before approving a medicine, an authority such as the FDA reviews its manufacturing, its clinical evidence and its label. Research compounds have had no such review. Nothing we sell has been evaluated, cleared or approved by the FDA, EMA or any medical authority.",
          "Purity does not close that gap. A chromatogram can show one clean peak yet say nothing about sterility, safety or legal status. Only a regulator can approve a product, whatever the results."
        ],
        "plainAnswer": "The two grades are never interchangeable. A pharmaceutical-grade product is manufactured under GMP and approved by a regulator for clinical use. A research-grade compound is made and tested for laboratory work only. Our catalog is research grade and must never be given to humans or animals. Before approving a medicine, an authority such as the FDA reviews its manufacturing, its clinical evidence and its label. Research compounds have had no such review. Nothing we sell has been evaluated, cleared or approved by the FDA, EMA or any medical authority. Purity does not close that gap. A chromatogram can show one clean peak yet say nothing about sterility, safety or legal status. Only a regulator can approve a product, whatever the results."
      },
      {
        "id": "do-you-offer-custom-synthesis",
        "question": "Can I order custom synthesis?",
        "paragraphs": [
          "Yes. Tell us the sequence, the quantity, the HPLC purity your method needs and any conjugation, amidation or acetylation. We reply with a quotation that states the price, the purity specification and the expected timeline. The material is for laboratory research only, under the same buyer rules as the catalog.",
          "The 1–3 business day dispatch window covers catalog stock only; a custom order follows the timeline in its quotation. Custom orders are also non-refundable, unless independent HPLC analysis shows purity below our ≥99% specification. The [refund policy](/refund-policy) lists the other exclusions.",
          "Purchasing departments can ask us for a quotation, a W-9 form and the documents available for a lot. Name your institution, the compounds and the quantities in the first message."
        ],
        "plainAnswer": "Yes. Tell us the sequence, the quantity, the HPLC purity your method needs and any conjugation, amidation or acetylation. We reply with a quotation that states the price, the purity specification and the expected timeline. The material is for laboratory research only, under the same buyer rules as the catalog. The 1–3 business day dispatch window covers catalog stock only; a custom order follows the timeline in its quotation. Custom orders are also non-refundable, unless independent HPLC analysis shows purity below our ≥99% specification. The refund policy lists the other exclusions. Purchasing departments can ask us for a quotation, a W-9 form and the documents available for a lot. Name your institution, the compounds and the quantities in the first message."
      }
    ]
  },
  {
    "id": "storage-and-handling",
    "title": "Cold storage basics",
    "intro": "Our peptides ship as dry, lyophilized powder in sealed glass vials. From then on, temperature, light, moisture and time in solution decide how long the material stays usable. This section gives storage conditions for dry vials and for solutions, and covers powder appearance, cloudy solutions, freezing and shelf life. It explains how to handle laboratory materials and is not medical or dosing guidance.",
    "asset": {
      "id": "storage-reference",
      "title": "Storage summary",
      "type": "rows",
      "rows": [
        {
          "label": "No. 1.",
          "body": "Sealed lyophilized vials. Laboratory freezer at −20°C, kept dark and dry. Generally 24 months or longer, provided the seal stays intact and the vial is not repeatedly thawed."
        },
        {
          "label": "No. 2.",
          "body": "Vials on the way to you. Insulated packaging with cooling gel packs. Lyophilized powder tolerates a few days at ambient temperature, so open the parcel when it arrives."
        },
        {
          "label": "No. 3.",
          "body": "Vials at your receiving dock. Move them to a laboratory freezer at −20°C promptly. Storage then follows No. 1 above. Do not leave unopened parcels on the dock or the bench."
        },
        {
          "label": "No. 4.",
          "body": "Solutions. 2–8°C, away from light. Around 28 days in bacteriostatic water is a working reference, not a guarantee; confirm it with your data."
        }
      ]
    },
    "items": [
      {
        "id": "how-do-i-store-peptides-freezer-or-fridge-for-lyophilized-peptides",
        "question": "How should sealed lyophilized vials be stored in the laboratory?",
        "paragraphs": [
          "In a laboratory freezer at −20°C, sealed, dark and dry. Under those conditions lyophilized vials generally keep for 24 months or longer. An archive freezer at −80°C is optional for long-term holdings. Put new vials away promptly on arrival, and log the date and lot number.",
          "A laboratory refrigerator at 2–8°C is for peptides in solution, not for long-term storage of dry vials. The 24-month figure assumes −20°C throughout. Parcels travel with cooling gel packs, as the [shipping policy](/shipping-policy) describes, so have freezer space ready before the delivery arrives.",
          "Let a frozen vial stand at room temperature for 20–30 minutes before opening it. A cold vial draws moisture from the air onto the powder. Keep the remaining vials in the freezer, away from light."
        ],
        "plainAnswer": "In a laboratory freezer at −20°C, sealed, dark and dry. Under those conditions lyophilized vials generally keep for 24 months or longer. An archive freezer at −80°C is optional for long-term holdings. Put new vials away promptly on arrival, and log the date and lot number. A laboratory refrigerator at 2–8°C is for peptides in solution, not for long-term storage of dry vials. The 24-month figure assumes −20°C throughout. Parcels travel with cooling gel packs, as the shipping policy describes, so have freezer space ready before the delivery arrives. Let a frozen vial stand at room temperature for 20–30 minutes before opening it. A cold vial draws moisture from the air onto the powder. Keep the remaining vials in the freezer, away from light."
      },
      {
        "id": "what-does-lyophilized-mean-why-does-it-arrive-as-powder",
        "question": "What is lyophilized powder, and why are peptides dried?",
        "paragraphs": [
          "Lyophilized means freeze-dried. The solution is frozen, then a vacuum draws off the ice as vapor, and a dry solid stays behind in the vial. We supply our peptides this way because they last far longer dry than they do dissolved.",
          "Many breakdown reactions in a peptide need water. With nearly all of it gone they slow sharply, so a sealed vial at −20°C generally keeps for 24 months or longer. Adding diluent reverses that. For a solution at 2–8°C in bacteriostatic water, around 28 days is a working reference, not a guarantee.",
          "Do not judge a vial by its powder. It may be a loose cake, a small pellet or a thin film that is hard to see. None of these shapes reflects purity. For that, read the HPLC figure on the lot's [published certificate](/certificates)."
        ],
        "plainAnswer": "Lyophilized means freeze-dried. The solution is frozen, then a vacuum draws off the ice as vapor, and a dry solid stays behind in the vial. We supply our peptides this way because they last far longer dry than they do dissolved. Many breakdown reactions in a peptide need water. With nearly all of it gone they slow sharply, so a sealed vial at −20°C generally keeps for 24 months or longer. Adding diluent reverses that. For a solution at 2–8°C in bacteriostatic water, around 28 days is a working reference, not a guarantee. Do not judge a vial by its powder. It may be a loose cake, a small pellet or a thin film that is hard to see. None of these shapes reflects purity. For that, read the HPLC figure on the lot's published certificate."
      },
      {
        "id": "my-peptide-didnt-fully-dissolve-or-looks-cloudy-is-it-bad",
        "question": "Why is my peptide solution cloudy or not fully dissolved?",
        "paragraphs": [
          "A cloudy solution needs a closer look, but it is not a purity result. Set it aside and keep it out of your assay. Then check four things: the solvent, the pH, the temperature and how the vial was mixed. The HPLC figure cannot explain why a solution is hazy.",
          "Plain water does not suit every sequence, and solubility is often lowest at the pH where a peptide has no net charge. Shaking adds foam, which can make a peptide clump, so let diluent run slowly down the inside wall and swirl.",
          "If the solution stays cloudy, contact us with the lot number, the diluent, the volume and the temperature you used. Reconstituted vials cannot be returned, so look up the solubility of a new compound first. The [refund policy](/refund-policy) covers items that arrive damaged or wrong, reported within 7 calendar days of delivery."
        ],
        "plainAnswer": "A cloudy solution needs a closer look, but it is not a purity result. Set it aside and keep it out of your assay. Then check four things: the solvent, the pH, the temperature and how the vial was mixed. The HPLC figure cannot explain why a solution is hazy. Plain water does not suit every sequence, and solubility is often lowest at the pH where a peptide has no net charge. Shaking adds foam, which can make a peptide clump, so let diluent run slowly down the inside wall and swirl. If the solution stays cloudy, contact us with the lot number, the diluent, the volume and the temperature you used. Reconstituted vials cannot be returned, so look up the solubility of a new compound first. The refund policy covers items that arrive damaged or wrong, reported within 7 calendar days of delivery."
      },
      {
        "id": "what-happens-if-you-dont-refrigerate-peptides",
        "question": "What does room temperature do to vials?",
        "paragraphs": [
          "Sealed lyophilized vials normally tolerate a few days at ambient temperature in transit. Weeks on a bench are another matter. The 24-month figure applies only to storage at −20°C, and warmth, light or moisture shortens it. The change is slow and gives no clear moment of failure.",
          "Sequence, heat and humidity all affect the loss, so one cutoff cannot fit all peptides. If a vial has been out of the freezer longer than a normal delivery, record how long and how warm, then confirm the material by analysis before relying on it.",
          "You cannot see the damage. Powder kept warm for weeks may look the same as powder from the freezer. A dated storage log for each lot tells you more than the vial does."
        ],
        "plainAnswer": "Sealed lyophilized vials normally tolerate a few days at ambient temperature in transit. Weeks on a bench are another matter. The 24-month figure applies only to storage at −20°C, and warmth, light or moisture shortens it. The change is slow and gives no clear moment of failure. Sequence, heat and humidity all affect the loss, so one cutoff cannot fit all peptides. If a vial has been out of the freezer longer than a normal delivery, record how long and how warm, then confirm the material by analysis before relying on it. You cannot see the damage. Powder kept warm for weeks may look the same as powder from the freezer. A dated storage log for each lot tells you more than the vial does."
      },
      {
        "id": "what-is-the-shelf-life-of-lyophilized-versus-reconstituted-research-peptides",
        "question": "How long do sealed lyophilized vials last compared with peptide solutions?",
        "paragraphs": [
          "Dry, sealed vials generally keep for 24 months or longer in a laboratory freezer at −20°C, protected from light and damp. In solution the time is far shorter. At 2–8°C, around 28 days in bacteriostatic water is a working reference, not a guarantee.",
          "Plan your work around that difference. Leave vials dry until an experiment is scheduled, and prepare only the volume you expect to use. Write the date, diluent and concentration on each solution. The true limit depends on the sequence, the pH and the solvent, so set your discard date from stability data measured under your laboratory's conditions."
        ],
        "plainAnswer": "Dry, sealed vials generally keep for 24 months or longer in a laboratory freezer at −20°C, protected from light and damp. In solution the time is far shorter. At 2–8°C, around 28 days in bacteriostatic water is a working reference, not a guarantee. Plan your work around that difference. Leave vials dry until an experiment is scheduled, and prepare only the volume you expect to use. Write the date, diluent and concentration on each solution. The true limit depends on the sequence, the pH and the solvent, so set your discard date from stability data measured under your laboratory's conditions."
      },
      {
        "id": "how-fragile-are-reconstituted-peptides",
        "question": "Are peptide solutions less stable?",
        "paragraphs": [
          "Yes, much less stable than dry powder. Water restarts the breakdown reactions that freeze-drying slowed, and the pace depends on the sequence, the pH and the temperature. Handling counts too. Shaking creates foam, which can make a peptide clump, so swirl gently and avoid repeated freeze–thaw.",
          "Some amino acids are weak points. Methionine and cysteine can oxidize, and asparagine can deamidate. Warmth speeds up most of these reactions, an unsuitable pH can too, and the solution can stay clear.",
          "Treat a solution as working stock: keep it at 2–8°C, dark, and dated. Dry vials are for storage. The [storage summary](#storage-reference) lists the conditions for each."
        ],
        "plainAnswer": "Yes, much less stable than dry powder. Water restarts the breakdown reactions that freeze-drying slowed, and the pace depends on the sequence, the pH and the temperature. Handling counts too. Shaking creates foam, which can make a peptide clump, so swirl gently and avoid repeated freeze–thaw. Some amino acids are weak points. Methionine and cysteine can oxidize, and asparagine can deamidate. Warmth speeds up most of these reactions, an unsuitable pH can too, and the solution can stay clear. Treat a solution as working stock: keep it at 2–8°C, dark, and dated. Dry vials are for storage. The storage summary lists the conditions for each."
      },
      {
        "id": "is-the-30-day-rule-real",
        "question": "Is a 30-day limit fixed?",
        "paragraphs": [
          "No. A 30-day limit is a habit, and one number cannot fit all peptides in solution. Our working reference is around 28 days at 2–8°C in bacteriostatic water, which is not a guarantee either. The sequence, diluent, pH and temperature all move the real figure.",
          "Some peptides in a well-chosen buffer will outlast a month. Others, stored warm or at the wrong pH, can change within days. A calendar cannot tell the two apart, but a repeat HPLC run on the stored solution can.",
          "Use stability data for your own compound and diluent when you have it. When you do not, prepare smaller volumes, run a fresh control, and note in the method how old the solution was."
        ],
        "plainAnswer": "No. A 30-day limit is a habit, and one number cannot fit all peptides in solution. Our working reference is around 28 days at 2–8°C in bacteriostatic water, which is not a guarantee either. The sequence, diluent, pH and temperature all move the real figure. Some peptides in a well-chosen buffer will outlast a month. Others, stored warm or at the wrong pH, can change within days. A calendar cannot tell the two apart, but a repeat HPLC run on the stored solution can. Use stability data for your own compound and diluent when you have it. When you do not, prepare smaller volumes, run a fresh control, and note in the method how old the solution was."
      },
      {
        "id": "can-i-freeze-a-reconstituted-vial",
        "question": "Can peptide solutions be frozen?",
        "paragraphs": [
          "Yes, ideally once only and in small portions. Repeated freeze–thaw harms peptides in solution, because each round can cause clumping and loss to the vial wall. For work in the near term, keep the solution at 2–8°C, away from light, and confirm how long it holds with your own stability data.",
          "Split the solution into single-use aliquots before it goes into the freezer. Label each tube with the compound, lot number, concentration and date. Thaw one at a time, and discard what is left instead of freezing it again.",
          "Whatever is still dry should stay sealed in the freezer at −20°C, since powder outlasts any solution. For a question about a particular compound, write to us through the [contact form](/contact-us)."
        ],
        "plainAnswer": "Yes, ideally once only and in small portions. Repeated freeze–thaw harms peptides in solution, because each round can cause clumping and loss to the vial wall. For work in the near term, keep the solution at 2–8°C, away from light, and confirm how long it holds with your own stability data. Split the solution into single-use aliquots before it goes into the freezer. Label each tube with the compound, lot number, concentration and date. Thaw one at a time, and discard what is left instead of freezing it again. Whatever is still dry should stay sealed in the freezer at −20°C, since powder outlasts any solution. For a question about a particular compound, write to us through the contact form."
      }
    ]
  },
  {
    "id": "returns-refunds-and-order-changes",
    "title": "Order changes, returns, refunds",
    "intro": "Your reason for writing decides which rule applies. Report damaged, missing or incorrect items within 7 days of delivery. Unopened vials can come back within 14 days, but only after we issue an RMA number. Opened or reconstituted vials are never accepted. The answers below follow the refund policy from first contact to the credit on your statement, and explain how to cancel an order.",
    "asset": {
      "id": "refund-timeline",
      "title": "Refund stages",
      "type": "stages",
      "stages": [
        {
          "label": "Stage 1. Contact.",
          "body": "For unopened vials, send your order number through the [contact form](/contact-us) within 14 days of delivery. For damaged, missing or incorrect items, email it with photos to orders@truesciencelab.com within 7 days."
        },
        {
          "label": "Stage 2. Approval.",
          "body": "We reply with a Return Merchandise Authorization number. Keep the parcel until you have it, because goods sent back without one are turned away and earn no refund."
        },
        {
          "label": "Stage 3. Return and check.",
          "body": "Unopened vials travel back at your cost, and we check their condition. Damage claims need no return shipment once your photos confirm the problem."
        },
        {
          "label": "Stage 4. Refund sent.",
          "body": "The money goes to your original payment method and usually shows within 5 to 10 business days. Unopened returns carry a 15% restocking and handling fee."
        },
        {
          "label": "Stage 5. Bank credit.",
          "body": "The day the credit shows is decided by your bank or card company, so it differs between issuers."
        }
      ]
    },
    "items": [
      {
        "id": "do-you-offer-refunds-or-returns",
        "question": "How do returns and refunds work?",
        "paragraphs": [
          "You may send back unopened, unused vials in their original packaging within 14 days of delivery. Ask us for a Return Merchandise Authorization number first. You pay the return postage, and a 15% restocking and handling fee comes off the refund. Vials that have been opened, used or reconstituted cannot be returned.",
          "Once a seal is broken, nobody can confirm how the contents were stored or handled. A laboratory that received such a vial would have no handling record to rely on.",
          "The [refund policy](/refund-policy) excludes opened, used or reconstituted vials, and products harmed by poor storage after delivery. Custom synthesis is refundable only if independent HPLC shows purity below 99%. Shipping fees come back only when the mistake was ours. Customs delays and incorrect addresses are not covered."
        ],
        "plainAnswer": "You may send back unopened, unused vials in their original packaging within 14 days of delivery. Ask us for a Return Merchandise Authorization number first. You pay the return postage, and a 15% restocking and handling fee comes off the refund. Vials that have been opened, used or reconstituted cannot be returned. Once a seal is broken, nobody can confirm how the contents were stored or handled. A laboratory that received such a vial would have no handling record to rely on. The refund policy excludes opened, used or reconstituted vials, and products harmed by poor storage after delivery. Custom synthesis is refundable only if independent HPLC shows purity below 99%. Shipping fees come back only when the mistake was ours. Customs delays and incorrect addresses are not covered."
      },
      {
        "id": "can-i-cancel-or-modify-my-order",
        "question": "Can I change or cancel an order?",
        "paragraphs": [
          "Yes, until it is packed. Contact us with your order number before then and we refund the full amount. After packing, the return rules apply instead. Dispatch follows within one to three business days of cleared payment, so write as soon as you notice a problem.",
          "Custom synthesis follows its own schedule, and we give you the processing time when you order. Once the material is made, a refund depends on one test: independent HPLC showing purity below 99%. Raise any change before the work begins.",
          "For a new address, item or quantity, send support your order number and the correction. We can make changes only before packing, which may happen the next business day."
        ],
        "plainAnswer": "Yes, until it is packed. Contact us with your order number before then and we refund the full amount. After packing, the return rules apply instead. Dispatch follows within one to three business days of cleared payment, so write as soon as you notice a problem. Custom synthesis follows its own schedule, and we give you the processing time when you order. Once the material is made, a refund depends on one test: independent HPLC showing purity below 99%. Raise any change before the work begins. For a new address, item or quantity, send support your order number and the correction. We can make changes only before packing, which may happen the next business day."
      },
      {
        "id": "what-if-my-order-never-arrives",
        "question": "What if a parcel goes missing?",
        "paragraphs": [
          "Write to us with the order number once tracking has shown no movement for 5 business days in a row. We open a trace with the carrier, which searches for the parcel and reports back. When the loss is verified, we ship a replacement free of charge.",
          "Check your tracking link before anything else. We email it when the order ships, and it also shows when you open the order in your account.",
          "Standard delivery takes 2–4 business days in the contiguous US, and express takes 1–2. Once tracking has stood still for 5 business days, send us the order number through the [contact form](/contact-us)."
        ],
        "plainAnswer": "Write to us with the order number once tracking has shown no movement for 5 business days in a row. We open a trace with the carrier, which searches for the parcel and reports back. When the loss is verified, we ship a replacement free of charge. Check your tracking link before anything else. We email it when the order ships, and it also shows when you open the order in your account. Standard delivery takes 2–4 business days in the contiguous US, and express takes 1–2. Once tracking has stood still for 5 business days, send us the order number through the contact form."
      },
      {
        "id": "what-if-i-receive-the-wrong-item",
        "question": "The wrong item arrived. What now?",
        "paragraphs": [
          "Tell us within 7 days of delivery. Email the order number, a short summary and photos to orders@truesciencelab.com, since the [contact form](/contact-us) takes no attachments. Damaged and missing items follow the same steps. After we confirm the error, you receive a free replacement or a full refund.",
          "Photograph the vial label with its lot number, plus the outer box. Those pictures let us compare what you received with what your order called for.",
          "As you unpack, compare lot numbers with the [published certificates](/certificates). A vial holding a different compound from the one you ordered is a wrong item, so report it within 7 days. That error is ours, with no restocking fee."
        ],
        "plainAnswer": "Tell us within 7 days of delivery. Email the order number, a short summary and photos to orders@truesciencelab.com, since the contact form takes no attachments. Damaged and missing items follow the same steps. After we confirm the error, you receive a free replacement or a full refund. Photograph the vial label with its lot number, plus the outer box. Those pictures let us compare what you received with what your order called for. As you unpack, compare lot numbers with the published certificates. A vial holding a different compound from the one you ordered is a wrong item, so report it within 7 days. That error is ours, with no restocking fee."
      },
      {
        "id": "do-you-offer-shipping-insurance",
        "question": "Are shipments insured?",
        "paragraphs": [
          "We sell no separate insurance. Our shipping and refund policies apply: a shipment verified as lost is replaced free, and damage reported with photos within 7 days of delivery brings a free replacement or full refund. Shipping fees come back only when the error was ours.",
          "Glass vials are sealed with crimp caps and travel in insulated packaging with cooling gel packs. The outer box is plain and names no compounds. Inspect it at the receiving dock, and photograph any damage before you unpack the contents."
        ],
        "plainAnswer": "We sell no separate insurance. Our shipping and refund policies apply: a shipment verified as lost is replaced free, and damage reported with photos within 7 days of delivery brings a free replacement or full refund. Shipping fees come back only when the error was ours. Glass vials are sealed with crimp caps and travel in insulated packaging with cooling gel packs. The outer box is plain and names no compounds. Inspect it at the receiving dock, and photograph any damage before you unpack the contents."
      },
      {
        "id": "how-long-do-refunds-take-to-appear",
        "question": "When will my refund show up?",
        "paragraphs": [
          "Most approved refunds appear on your original payment method within 5 to 10 business days. We issue the money promptly after approval. The rest of that time belongs to your bank or card company, which decides when the credit shows on your statement.",
          "An unopened return takes longer from start to finish, because the vials must reach us and pass a check first. The 5 to 10 business days count from approval, not from the day you mail the parcel.",
          "If 10 business days pass without a credit, send us your order number and we will check."
        ],
        "plainAnswer": "Most approved refunds appear on your original payment method within 5 to 10 business days. We issue the money promptly after approval. The rest of that time belongs to your bank or card company, which decides when the credit shows on your statement. An unopened return takes longer from start to finish, because the vials must reach us and pass a check first. The 5 to 10 business days count from approval, not from the day you mail the parcel. If 10 business days pass without a credit, send us your order number and we will check."
      }
    ]
  },
  {
    "id": "legality-and-research-use",
    "title": "Law and research use",
    "intro": "News about peptides in 2026 often mixes three stages: leaving a restricted category, a committee vote, and a finished rule. The timeline below shows when each event happened, what it changed, what it did not, and where to read the source. It is general information, not legal advice. Our compounds are for laboratory research only at every stage.",
    "asset": {
      "id": "regulatory-timeline",
      "title": "Regulatory dates",
      "type": "timeline",
      "timelineRows": [
        {
          "label": "No. 1",
          "date": "September 2023 through December 2024",
          "event": "FDA placed a group of peptides, often compounded by pharmacies, in Category 2 of its interim list of 503A bulk drug substances, which holds those the agency found to raise significant safety concerns. BPC-157, TB-500, CJC-1295 and ipamorelin were in the group, and licensed clinical supply of them ended within weeks. Sources disagree on the count. Secretary Kennedy has put it at 19 peptides, reclassified in September 2023.",
          "changed": "Pharmacies covered by section 503A stopped compounding these substances. FDA could now cite the significant safety risk designation when it acted against any compounder still distributing them.",
          "notChanged": "Rules for research suppliers. The category concerns pharmacy compounding, and our compounds are for laboratory research use only.",
          "source": "FDA, Bulk Drug Substances Nominated for Use in Compounding Under Section 503A, fda.gov"
        },
        {
          "label": "No. 2",
          "date": "February 27, 2026",
          "event": "HHS Secretary Robert F. Kennedy Jr. said in an interview that the administration intended to widen access to roughly 14 peptides through lawful pharmacy compounding. He expected action from FDA in a couple of weeks. The statement described a plan, and FDA had not yet published an updated list.",
          "changed": "Nothing in law. An official's stated expectation has no legal effect on its own.",
          "notChanged": "Every category, list and rule stayed as it was. Even a completed reclassification would have left these peptides without FDA approval as drugs.",
          "source": "HHS public statements, hhs.gov. Coverage of the remarks appears at npr.org."
        },
        {
          "label": "No. 3",
          "date": "April 15 and 16, 2026",
          "event": "FDA issued a revised interim 503A Bulks List on 15 April 2026 with two changes, each caused by withdrawn nominations. First, it said twelve bulk drug substances, all peptides, would leave Category 2 within seven calendar days. Second, it took GHK-Cu for non-injectable routes off Category 1, a change traced in No. 4. A separate Federal Register notice published 16 April 2026 scheduled an advisory committee hearing on July 23 and 24, 2026: \"Pharmacy Compounding Advisory Committee; Notice of Meeting\" (Docket No. FDA-2025-N-6895, FR Doc. 2026-07361).",
          "changed": "The Category 2 removals now had a seven-day deadline, and seven of the substances had a hearing date.",
          "notChanged": "FDA cited withdrawn nominations and made no new safety finding. A substance that leaves Category 2 does not become eligible for compounding under section 503A, and none of the twelve moved to Category 1. The Federal Register notice set the hearing dates and said nothing about the removals.",
          "source": "Federal Register, FR Doc. 2026-07361, Docket No. FDA-2025-N-6895, federalregister.gov. FDA interim 503A Bulks List, fda.gov."
        },
        {
          "label": "No. 4",
          "date": "April 22, 2026",
          "event": "Twelve peptides left Category 2: BPC-157, LL-37, Dihexa acetate, DSIP, Epitalon, injectable GHK-Cu, KPV, PEG-MGF, Melanotan II, MOTS-c, Semax and TB-500. The non-injectable form of GHK-Cu left Category 1 on that date too, again because nominations had been withdrawn. FDA later reversed that second step. A nominator explained on May 5, 2026 that only its injectable nomination was meant to be withdrawn, and a document revision dated May 14, 2026 returned GHK-Cu, except for injectable routes, to Category 1.",
          "changed": "The significant safety risk category no longer applied to eleven substances and injectable GHK-Cu. Non-injectable GHK-Cu was absent from Category 1 for about three weeks, then restored.",
          "notChanged": "The removed substances were neither flagged as high risk nor expressly permitted, and none is an approved drug. Category 1 means under evaluation, with interim enforcement discretion. Returning GHK-Cu to it was not approval and did not put it on the 503A Bulks List. PCAC must still review both GHK-Cu routes before the end of February 2027.",
          "source": "FDA, Updates to categories of substances nominated for the 503A bulk drug substances list, revised May 14, 2026, fda.gov"
        },
        {
          "label": "No. 5",
          "date": "July 23, 2026",
          "event": "The Pharmacy Compounding Advisory Committee met in Silver Spring, Maryland, at FDA's White Oak campus to review BPC-157, KPV, TB-500 and MOTS-c in free base and acetate forms. It recommended all four. BPC-157, KPV and TB-500 each received 8 votes to 6 with one abstention, and MOTS-c received 7 to 5 with two. FDA staff scientists had advised against adding them, saying the data did not support it.",
          "changed": "The committee advised adding four substances to the 503A Bulks List.",
          "notChanged": "FDA does not have to follow the panel, and none of these peptides became an approved drug.",
          "source": "FDA, Meeting of the Pharmacy Compounding Advisory Committee, July 23 and 24, 2026, fda.gov"
        },
        {
          "label": "No. 6",
          "date": "July 24, 2026",
          "event": "On day two the committee reviewed Epitalon, Semax and Emideltide, also known as DSIP. It recommended the first two and rejected Emideltide 6 to 7 with one abstention. Across both days, six of seven substances received a recommendation.",
          "changed": "FDA's compounding record now held recommendations for six substances. Emideltide was the only one turned down.",
          "notChanged": "A committee recommendation leaves federal law as it was and puts nothing on the 503A Bulks List. FDA has made no final determination, and 21 CFR 216.23 names none of the six.",
          "source": "21 CFR 216.23, ecfr.gov. FDA advisory committee meeting materials, fda.gov."
        },
        {
          "label": "No. 7",
          "date": "Coming next",
          "event": "FDA is expected to propose a rule on the recommended peptides and take public comment. Observers also anticipate informal enforcement discretion while that runs. Estimates of the timing vary: one legal analysis expects eight to twelve months before pharmacies under 503A have clear authority to compound them.",
          "changed": "Nothing yet. FDA had published no proposed rule as of this review.",
          "notChanged": "Informal enforcement discretion is not a rule and has less legal force than finished rulemaking.",
          "source": "Federal Register, federalregister.gov. Check the docket for current status."
        },
        {
          "label": "No. 8",
          "date": "Before the end of February 2027",
          "event": "PCAC plans a second meeting on the five substances left over from July: Cathelicidin LL-37, Dihexa acetate, injectable GHK-Cu, PEG-MGF and Melanotan II.",
          "changed": "Nothing until the meeting occurs.",
          "notChanged": "A planned meeting changes no legal status, and any recommendation from it will again be advisory.",
          "source": "FDA advisory committee calendar, fda.gov"
        }
      ],
      "closingLine": "Rely on an official FDA notice or an amended regulation. Words such as approved, unbanned or legalized merge separate stages and describe none correctly. Whatever happens with compounding rules, True Science Lab supplies its products for laboratory research use only, never for human or veterinary use."
    },
    "items": [
      {
        "id": "what-does-research-use-only-mean",
        "question": "How is \"research use only\" defined?",
        "paragraphs": [
          "Material with this label is sold for laboratory work and must not be used in humans or animals. The phrase states intended use, which federal law weighs when judging how a product is marketed. FDA treats marketing unapproved products for human use as a violation, regardless of the label.",
          "The words give neither seller nor buyer any special legal permission. Under the Federal Food, Drug, and Cosmetic Act, a product promoted to treat, prevent or cure a condition in people is a drug. To our understanding, selling it without approval breaks that law even when the label says research use only. Claims made on a page or in a message count too. This is general information, not legal advice.",
          "Our own rules add to this. Every item ships for laboratory research, and buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. We do not answer questions about personal use of any compound. Health questions belong with a licensed clinician."
        ],
        "plainAnswer": "Material with this label is sold for laboratory work and must not be used in humans or animals. The phrase states intended use, which federal law weighs when judging how a product is marketed. FDA treats marketing unapproved products for human use as a violation, regardless of the label. The words give neither seller nor buyer any special legal permission. Under the Federal Food, Drug, and Cosmetic Act, a product promoted to treat, prevent or cure a condition in people is a drug. To our understanding, selling it without approval breaks that law even when the label says research use only. Claims made on a page or in a message count too. This is general information, not legal advice. Our own rules add to this. Every item ships for laboratory research, and buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. We do not answer questions about personal use of any compound. Health questions belong with a licensed clinician."
      },
      {
        "id": "what-does-for-research-use-only-imply-about-safety-and-efficacy",
        "question": "Does \"research use only\" say anything about safety or efficacy?",
        "paragraphs": [
          "No. The label states intended use and makes no claim that a compound is safe or effective in people. Our products are not FDA-approved. Approval examines one specific product, its indication and its label. A purity result from a laboratory sample answers none of those questions.",
          "A certificate of analysis covers measurement: HPLC purity and the mass spectrometry result for one lot. HPLC purity is not a sterility test or safety finding. The certificate makes no claim about effects in people.",
          "The regulatory record does not fill that gap. When an advisory committee reviewed seven peptides in July 2026, FDA staff scientists advised against all of them. The committee's own votes are advice to the agency and approve nothing. We report both as they stand and add no view of our own. A committee vote, a certificate and a laboratory result each answer a narrow question, and none of them shows that a compound is safe or effective in people."
        ],
        "plainAnswer": "No. The label states intended use and makes no claim that a compound is safe or effective in people. Our products are not FDA-approved. Approval examines one specific product, its indication and its label. A purity result from a laboratory sample answers none of those questions. A certificate of analysis covers measurement: HPLC purity and the mass spectrometry result for one lot. HPLC purity is not a sterility test or safety finding. The certificate makes no claim about effects in people. The regulatory record does not fill that gap. When an advisory committee reviewed seven peptides in July 2026, FDA staff scientists advised against all of them. The committee's own votes are advice to the agency and approve nothing. We report both as they stand and add no view of our own. A committee vote, a certificate and a laboratory result each answer a narrow question, and none of them shows that a compound is safe or effective in people."
      },
      {
        "id": "why-wont-you-provide-dosing-or-usage-instructions",
        "question": "Why is no dosing or usage advice given?",
        "paragraphs": [
          "Such instructions would describe use in people, and no product here is for use in or on a person. Giving them would also break the terms every order ships under. What we publish is laboratory information on storing vials and preparing solutions. Anyone with a health question should ask a licensed clinician.",
          "Identity is a second reason. In July 2026, FDA staff told the committee that multiple materials sold as BPC-157 held different active molecules. A name on a label does not establish what a vial contains, so laboratories should confirm identity before any experiment.",
          "We do publish storage and handling information for the bench. It covers freezer temperature, reconstitution and expected shelf life, all of which concern a material in a vial. None of it is guidance for giving a compound to humans or animals."
        ],
        "plainAnswer": "Such instructions would describe use in people, and no product here is for use in or on a person. Giving them would also break the terms every order ships under. What we publish is laboratory information on storing vials and preparing solutions. Anyone with a health question should ask a licensed clinician. Identity is a second reason. In July 2026, FDA staff told the committee that multiple materials sold as BPC-157 held different active molecules. A name on a label does not establish what a vial contains, so laboratories should confirm identity before any experiment. We do publish storage and handling information for the bench. It covers freezer temperature, reconstitution and expected shelf life, all of which concern a material in a vial. None of it is guidance for giving a compound to humans or animals."
      },
      {
        "id": "can-anyone-buy-research-only-peptides",
        "question": "Who may buy research peptides?",
        "paragraphs": [
          "Every buyer must be 21 or older and also a trained researcher, laboratory technician or institutional buyer. Buyers confirm both points themselves. Orders ship for in-vitro laboratory research only, and no compound may be given to humans or animals by any route. Federal and state rules can add limits.",
          "At the federal level, our products are not FDA-approved. To our understanding, the Controlled Substances Act does not schedule these compounds either, so drug-scheduling rules do not cover them. That describes how they are classified and permits no use in people.",
          "State law is a separate question with varying answers. Some states control possession or sale of unapproved substances more strictly than federal law does, and a few restrict which types of entity may buy them. Look up the rules where your laboratory is located.",
          "Sports bodies set rules of their own. In the World Anti-Doping Agency list, BPC-157 falls under S0, the category for non-approved substances, and USADA has published a warning about it. Those rules concern use by people, which our terms forbid. These materials are never for athletes or anyone else to use."
        ],
        "plainAnswer": "Every buyer must be 21 or older and also a trained researcher, laboratory technician or institutional buyer. Buyers confirm both points themselves. Orders ship for in-vitro laboratory research only, and no compound may be given to humans or animals by any route. Federal and state rules can add limits. At the federal level, our products are not FDA-approved. To our understanding, the Controlled Substances Act does not schedule these compounds either, so drug-scheduling rules do not cover them. That describes how they are classified and permits no use in people. State law is a separate question with varying answers. Some states control possession or sale of unapproved substances more strictly than federal law does, and a few restrict which types of entity may buy them. Look up the rules where your laboratory is located. Sports bodies set rules of their own. In the World Anti-Doping Agency list, BPC-157 falls under S0, the category for non-approved substances, and USADA has published a warning about it. Those rules concern use by people, which our terms forbid. These materials are never for athletes or anyone else to use."
      },
      {
        "id": "do-i-need-a-license-or-lab-affiliation-to-order",
        "question": "Is a lab affiliation or license required?",
        "paragraphs": [
          "Buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. To our understanding, no federal license or DEA registration is needed, since our products are neither approved drugs nor scheduled substances. Check state law before ordering.",
          "The lack of a license rule does not authorize any particular use of a compound. It follows from where these substances sit: outside the approved-drug pathway and outside the controlled-substance schedules. Every order remains under research use only terms, which exclude human and veterinary use.",
          "States can go further than federal law, and a handful set conditions for purchasing unapproved substances. Read FDA.gov for the federal position. For state rules, ask your state board or the attorney general. This is not legal advice."
        ],
        "plainAnswer": "Buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. To our understanding, no federal license or DEA registration is needed, since our products are neither approved drugs nor scheduled substances. Check state law before ordering. The lack of a license rule does not authorize any particular use of a compound. It follows from where these substances sit: outside the approved-drug pathway and outside the controlled-substance schedules. Every order remains under research use only terms, which exclude human and veterinary use. States can go further than federal law, and a handful set conditions for purchasing unapproved substances. Read FDA.gov for the federal position. For state rules, ask your state board or the attorney general. This is not legal advice."
      },
      {
        "id": "are-peptides-legal-to-buy-in-the-us-in-2026",
        "question": "Can US labs lawfully buy peptides in 2026?",
        "paragraphs": [
          "Research peptides are sold for laboratory use only and are not FDA-approved drugs. To our understanding, federal law in 2026 does not prohibit buying them for that use, and they are not controlled substances. Under the Federal Food, Drug, and Cosmetic Act, selling an unapproved product for human use is a violation. States can add conditions.",
          "What made news in 2026 was pharmacy compounding. FDA took twelve peptides off Category 2 of its interim 503A list on April 22, 2026. An advisory committee then recommended six of the seven substances it reviewed on July 23 and 24 for the 503A Bulks List. No peptide became an approved drug as a result, and laboratory materials remain for research use only.",
          "Purpose decides the legal question. We sell these compounds as laboratory materials, never for use in people. Marketing any of them for human use would break federal law, and regulators act on that conduct.",
          "Requirements also vary by state, and a few apply tighter rules to unapproved substances than the federal government does. No single answer covers every laboratory, so confirm your own state's position with its regulator or an attorney."
        ],
        "plainAnswer": "Research peptides are sold for laboratory use only and are not FDA-approved drugs. To our understanding, federal law in 2026 does not prohibit buying them for that use, and they are not controlled substances. Under the Federal Food, Drug, and Cosmetic Act, selling an unapproved product for human use is a violation. States can add conditions. What made news in 2026 was pharmacy compounding. FDA took twelve peptides off Category 2 of its interim 503A list on April 22, 2026. An advisory committee then recommended six of the seven substances it reviewed on July 23 and 24 for the 503A Bulks List. No peptide became an approved drug as a result, and laboratory materials remain for research use only. Purpose decides the legal question. We sell these compounds as laboratory materials, never for use in people. Marketing any of them for human use would break federal law, and regulators act on that conduct. Requirements also vary by state, and a few apply tighter rules to unapproved substances than the federal government does. No single answer covers every laboratory, so confirm your own state's position with its regulator or an attorney."
      },
      {
        "id": "what-are-the-regulations-surrounding-the-purchase-of-research-peptides-in-the-us",
        "question": "Which US regulations apply when a laboratory purchases research peptides?",
        "paragraphs": [
          "Three sets of rules apply. The Federal Food, Drug, and Cosmetic Act says what a drug is and controls marketing claims. Within it, section 503A deals with pharmacy compounding, which is separate from research supply. State law can add requirements. Our own terms also bar any use in humans or animals.",
          "Section 503A is often misread. It covers what licensed pharmacies may prepare against a valid patient prescription. A substance joins the 503A Bulks List, published at 21 CFR 216.23, only through rulemaking. To our understanding, it does not regulate research suppliers or the laboratories that purchase from them.",
          "Suppliers do answer to marketing law. Promoting a product to treat, prevent or cure a condition in people makes it a drug in federal terms, and drugs need approval. Our products are not FDA-approved, so we make no such claim.",
          "Sport keeps its own prohibited lists, through the World Anti-Doping Agency and USADA, separate from federal and state law. Those lists concern people, not laboratory work. Our materials are never for use by athletes or anyone else."
        ],
        "plainAnswer": "Three sets of rules apply. The Federal Food, Drug, and Cosmetic Act says what a drug is and controls marketing claims. Within it, section 503A deals with pharmacy compounding, which is separate from research supply. State law can add requirements. Our own terms also bar any use in humans or animals. Section 503A is often misread. It covers what licensed pharmacies may prepare against a valid patient prescription. A substance joins the 503A Bulks List, published at 21 CFR 216.23, only through rulemaking. To our understanding, it does not regulate research suppliers or the laboratories that purchase from them. Suppliers do answer to marketing law. Promoting a product to treat, prevent or cure a condition in people makes it a drug in federal terms, and drugs need approval. Our products are not FDA-approved, so we make no such claim. Sport keeps its own prohibited lists, through the World Anti-Doping Agency and USADA, separate from federal and state law. Those lists concern people, not laboratory work. Our materials are never for use by athletes or anyone else."
      },
      {
        "id": "is-it-illegal-to-sell-research-peptides",
        "question": "Can research peptides be sold lawfully?",
        "paragraphs": [
          "To our understanding, federal law does not prohibit selling these compounds for lab research. Selling them for human use is illegal. Under the Federal Food, Drug, and Cosmetic Act, marketing a product to treat, prevent or cure a condition in people makes it a drug. Without approval, the law's misbranding and unapproved new drug provisions apply.",
          "Enforcement tends to focus on what a seller says. FDA warning letters usually quote claims from a website, an email or a social media account. Our products are never for use in people or animals, so our staff give no advice on it.",
          "Mislabeled material is a separate concern. FDA staff said at the July 2026 advisory committee meeting that multiple products sold as BPC-157 contained different active molecules. Match each vial's lot number to its published certificate, or send us that number if none is listed.",
          "True Science Lab sells under research use only terms, makes no human-use claims and gives no dosing guidance. That is our policy, and to our understanding it follows what federal law requires of a seller."
        ],
        "plainAnswer": "To our understanding, federal law does not prohibit selling these compounds for lab research. Selling them for human use is illegal. Under the Federal Food, Drug, and Cosmetic Act, marketing a product to treat, prevent or cure a condition in people makes it a drug. Without approval, the law's misbranding and unapproved new drug provisions apply. Enforcement tends to focus on what a seller says. FDA warning letters usually quote claims from a website, an email or a social media account. Our products are never for use in people or animals, so our staff give no advice on it. Mislabeled material is a separate concern. FDA staff said at the July 2026 advisory committee meeting that multiple products sold as BPC-157 contained different active molecules. Match each vial's lot number to its published certificate, or send us that number if none is listed. True Science Lab sells under research use only terms, makes no human-use claims and gives no dosing guidance. That is our policy, and to our understanding it follows what federal law requires of a seller."
      },
      {
        "id": "are-there-penalties-for-buying-or-selling-research-peptides-online-in-the-us",
        "question": "What penalties apply to selling or buying research peptides online in the US?",
        "paragraphs": [
          "Penalties are aimed mainly at sellers who market for human use. FDA can send warning letters, seek injunctions, seize products and refer cases for prosecution. Customs can seize imported goods. Buyers should check which federal and state rules apply to them. This is general information, not legal advice.",
          "FDA's Category 2 record is an example. Between 2023 and 2026 the agency relied on the significant safety risk designation to act against compounders who distributed those substances. Each time the trigger was something done: a preparation, a sale or a claim.",
          "Anti-doping penalties come from sports bodies, not from FDA or a court. They concern use or possession by an athlete, and no athlete or other person may use the materials we sell.",
          "The regulatory position is still changing, so treat these answers as general information, not legal advice. Check FDA.gov for the current federal position and ask a qualified attorney about your own case."
        ],
        "plainAnswer": "Penalties are aimed mainly at sellers who market for human use. FDA can send warning letters, seek injunctions, seize products and refer cases for prosecution. Customs can seize imported goods. Buyers should check which federal and state rules apply to them. This is general information, not legal advice. FDA's Category 2 record is an example. Between 2023 and 2026 the agency relied on the significant safety risk designation to act against compounders who distributed those substances. Each time the trigger was something done: a preparation, a sale or a claim. Anti-doping penalties come from sports bodies, not from FDA or a court. They concern use or possession by an athlete, and no athlete or other person may use the materials we sell. The regulatory position is still changing, so treat these answers as general information, not legal advice. Check FDA.gov for the current federal position and ask a qualified attorney about your own case."
      },
      {
        "id": "can-i-legally-import-research-peptides-for-personal-use-in-the-united-states",
        "question": "Can research peptides be imported into the United States?",
        "paragraphs": [
          "Imports face two checks. Unapproved drugs from abroad can be refused entry by FDA and held or seized by Customs and Border Protection. No general right to import for personal use covers these compounds. FDA's policy on that subject is narrow enforcement discretion, creates no entitlement and clears no class of unapproved substances.",
          "We do not supply for personal use. Orders leave facilities in the United States for laboratory work by qualified researchers only.",
          "Overseas sourcing adds an identity question. In July 2026, FDA described a lack of standardization in this market, and the concern grows when a foreign source cannot be verified. Before using any material, a laboratory should hold an independent test result that matches its lot number."
        ],
        "plainAnswer": "Imports face two checks. Unapproved drugs from abroad can be refused entry by FDA and held or seized by Customs and Border Protection. No general right to import for personal use covers these compounds. FDA's policy on that subject is narrow enforcement discretion, creates no entitlement and clears no class of unapproved substances. We do not supply for personal use. Orders leave facilities in the United States for laboratory work by qualified researchers only. Overseas sourcing adds an identity question. In July 2026, FDA described a lack of standardization in this market, and the concern grows when a foreign source cannot be verified. Before using any material, a laboratory should hold an independent test result that matches its lot number."
      },
      {
        "id": "what-did-the-july-2026-pcac-vote-actually-change",
        "question": "What changed after the July 2026 PCAC vote?",
        "paragraphs": [
          "The law did not change. FDA gained a recommendation: its Pharmacy Compounding Advisory Committee reviewed seven peptides on July 23 and 24, 2026 and supported adding six to the 503A Bulks List. Those votes do not bind FDA. The agency has made no final determination, and 21 CFR 216.23 lists none of the six.",
          "Three events were often reported as one. In April, substances left Category 2. In July, a committee made recommendations. The third, a place on the 503A Bulks List, needs notice-and-comment rulemaking, and none had opened when this answer was reviewed. Each differs in legal effect.",
          "On day one BPC-157, KPV and TB-500 each received 8 votes to 6 with one abstention, and MOTS-c received 7 to 5 with two. On day two, Epitalon and Semax were recommended. Emideltide, also called DSIP, fell short at 6 to 7 with one abstention.",
          "The committee and FDA's own scientists disagreed. Staff had advised against listing any of the seven substances, yet six received a recommendation. The vote remains advice to the agency, not evidence that a compound is safe or effective.",
          "FDA decides what happens next. It reads the recommendations and public comment, then chooses whether to start rulemaking. One legal analysis estimates eight to twelve months for that cycle, and other published estimates are longer. Some analysts expect informal enforcement discretion before then, which would have less legal weight than a finished rule and approve no drug.",
          "Compounding rules concern pharmacies that prepare substances for patient prescriptions. They do not change how our products may be used. Before and since the vote, True Science Lab has supplied them for laboratory research use only."
        ],
        "plainAnswer": "The law did not change. FDA gained a recommendation: its Pharmacy Compounding Advisory Committee reviewed seven peptides on July 23 and 24, 2026 and supported adding six to the 503A Bulks List. Those votes do not bind FDA. The agency has made no final determination, and 21 CFR 216.23 lists none of the six. Three events were often reported as one. In April, substances left Category 2. In July, a committee made recommendations. The third, a place on the 503A Bulks List, needs notice-and-comment rulemaking, and none had opened when this answer was reviewed. Each differs in legal effect. On day one BPC-157, KPV and TB-500 each received 8 votes to 6 with one abstention, and MOTS-c received 7 to 5 with two. On day two, Epitalon and Semax were recommended. Emideltide, also called DSIP, fell short at 6 to 7 with one abstention. The committee and FDA's own scientists disagreed. Staff had advised against listing any of the seven substances, yet six received a recommendation. The vote remains advice to the agency, not evidence that a compound is safe or effective. FDA decides what happens next. It reads the recommendations and public comment, then chooses whether to start rulemaking. One legal analysis estimates eight to twelve months for that cycle, and other published estimates are longer. Some analysts expect informal enforcement discretion before then, which would have less legal weight than a finished rule and approve no drug. Compounding rules concern pharmacies that prepare substances for patient prescriptions. They do not change how our products may be used. Before and since the vote, True Science Lab has supplied them for laboratory research use only."
      },
      {
        "id": "is-bpc-157-legal-in-2026",
        "question": "How is BPC-157 regulated?",
        "paragraphs": [
          "BPC-157 is neither an FDA-approved drug nor a controlled substance. To our understanding, federal law does not prohibit its sale for laboratory research. Marketing it for human use violates the Federal Food, Drug, and Cosmetic Act. The 2026 changes concerned pharmacy compounding and approved nothing.",
          "Two steps are complete. On April 22, 2026, FDA took BPC-157 off Category 2 because its nominations had been withdrawn. On July 23, 2026, the advisory committee voted 8 to 6, with one abstention, to recommend it for the 503A Bulks List. A third step, the listing itself, has not happened.",
          "A recommendation is not a rule. BPC-157 can enter 21 CFR 216.23 only after FDA completes notice-and-comment rulemaking, and until then licensed pharmacies have no clear authority to compound it. Drug approval is as far away as it was in 2023. We supply it for laboratory research only.",
          "The World Anti-Doping Agency also lists BPC-157 under S0, for non-approved substances, and USADA has published a warning. Our material is never for use by athletes or anyone else, whatever FDA decides."
        ],
        "plainAnswer": "BPC-157 is neither an FDA-approved drug nor a controlled substance. To our understanding, federal law does not prohibit its sale for laboratory research. Marketing it for human use violates the Federal Food, Drug, and Cosmetic Act. The 2026 changes concerned pharmacy compounding and approved nothing. Two steps are complete. On April 22, 2026, FDA took BPC-157 off Category 2 because its nominations had been withdrawn. On July 23, 2026, the advisory committee voted 8 to 6, with one abstention, to recommend it for the 503A Bulks List. A third step, the listing itself, has not happened. A recommendation is not a rule. BPC-157 can enter 21 CFR 216.23 only after FDA completes notice-and-comment rulemaking, and until then licensed pharmacies have no clear authority to compound it. Drug approval is as far away as it was in 2023. We supply it for laboratory research only. The World Anti-Doping Agency also lists BPC-157 under S0, for non-approved substances, and USADA has published a warning. Our material is never for use by athletes or anyone else, whatever FDA decides."
      },
      {
        "id": "is-tb-500-legal-in-2026",
        "question": "How is TB-500 regulated?",
        "paragraphs": [
          "TB-500, a thymosin beta-4 related peptide, is not FDA-approved and not a scheduled substance. FDA took it off Category 2 on April 22, 2026. On July 23, 2026 the advisory committee voted 8 to 6, with one abstention, to recommend it. It is not on the 503A Bulks List.",
          "An advisory recommendation is not an approval. TB-500 is not FDA approved for any use. Whatever happens with the compounding rules, we supply it for laboratory research only, and it must never be used in humans or animals.",
          "As with BPC-157, only completed rulemaking could add TB-500 to the list."
        ],
        "plainAnswer": "TB-500, a thymosin beta-4 related peptide, is not FDA-approved and not a scheduled substance. FDA took it off Category 2 on April 22, 2026. On July 23, 2026 the advisory committee voted 8 to 6, with one abstention, to recommend it. It is not on the 503A Bulks List. An advisory recommendation is not an approval. TB-500 is not FDA approved for any use. Whatever happens with the compounding rules, we supply it for laboratory research only, and it must never be used in humans or animals. As with BPC-157, only completed rulemaking could add TB-500 to the list."
      },
      {
        "id": "is-ghk-cu-legal-in-2026",
        "question": "How is GHK-Cu regulated?",
        "paragraphs": [
          "FDA handles GHK-Cu as two entries, divided by route. Injectable GHK-Cu left Category 2 on April 22, 2026. Non-injectable GHK-Cu is in Category 1, which means under evaluation with interim enforcement discretion. Neither is an FDA-approved drug. We supply GHK-Cu for laboratory research only.",
          "The Category 1 entry was removed and then restored. FDA took both forms out of their categories on April 22 after nominations were withdrawn. On May 5, 2026, a nominator explained that only its injectable nomination should have been withdrawn. A revision dated May 14, 2026 put GHK-Cu, except for injectable routes, back in Category 1.",
          "The July hearing covered neither form. Both are due at a second advisory committee meeting before the end of February 2027, with Cathelicidin LL-37, Dihexa acetate, PEG-MGF and Melanotan II. Category 1 is a form of enforcement discretion, not approval, and not a place on the 503A Bulks List."
        ],
        "plainAnswer": "FDA handles GHK-Cu as two entries, divided by route. Injectable GHK-Cu left Category 2 on April 22, 2026. Non-injectable GHK-Cu is in Category 1, which means under evaluation with interim enforcement discretion. Neither is an FDA-approved drug. We supply GHK-Cu for laboratory research only. The Category 1 entry was removed and then restored. FDA took both forms out of their categories on April 22 after nominations were withdrawn. On May 5, 2026, a nominator explained that only its injectable nomination should have been withdrawn. A revision dated May 14, 2026 put GHK-Cu, except for injectable routes, back in Category 1. The July hearing covered neither form. Both are due at a second advisory committee meeting before the end of February 2027, with Cathelicidin LL-37, Dihexa acetate, PEG-MGF and Melanotan II. Category 1 is a form of enforcement discretion, not approval, and not a place on the 503A Bulks List."
      },
      {
        "id": "are-research-peptides-fda-approved",
        "question": "Are these peptides FDA approved?",
        "paragraphs": [
          "No. Our products are not FDA-approved, and no peptide in our regulatory timeline is an approved drug. Approval covers one finished product, including its indication, manufacturing process and label. Peptides sold for research use have not had that review, and the 2026 compounding news did not alter that.",
          "Compounding and approval are different pathways. If a substance joins the 503A Bulks List, licensed pharmacies may prepare it against a valid prescription, and the listing says nothing about clinical benefit. Drug approval demands far more evidence. None of the peptides reviewed in July 2026 has met that standard, so do not read a compounding headline as an approval.",
          "Go to the official document. FDA posts its changes at fda.gov, the Federal Register publishes proposed and final rules, and 21 CFR 216.23 holds the current list. Be careful with summaries that say approved, unbanned or legalized, because one word cannot describe several separate stages.",
          "Whatever FDA decides, True Science Lab supplies every compound for laboratory research use only, never for human or veterinary use."
        ],
        "plainAnswer": "No. Our products are not FDA-approved, and no peptide in our regulatory timeline is an approved drug. Approval covers one finished product, including its indication, manufacturing process and label. Peptides sold for research use have not had that review, and the 2026 compounding news did not alter that. Compounding and approval are different pathways. If a substance joins the 503A Bulks List, licensed pharmacies may prepare it against a valid prescription, and the listing says nothing about clinical benefit. Drug approval demands far more evidence. None of the peptides reviewed in July 2026 has met that standard, so do not read a compounding headline as an approval. Go to the official document. FDA posts its changes at fda.gov, the Federal Register publishes proposed and final rules, and 21 CFR 216.23 holds the current list. Be careful with summaries that say approved, unbanned or legalized, because one word cannot describe several separate stages. Whatever FDA decides, True Science Lab supplies every compound for laboratory research use only, never for human or veterinary use."
      }
    ]
  }
];

export const ALL_VISIBLE_FAQS = [
  {
    "id": "what-is-the-difference-between-a-research-peptide-supplier-and-a-clinical-peptide-provider",
    "category": "trust-and-legitimacy",
    "question": "How does a research peptide supplier differ from a licensed medical provider?",
    "plainAnswer": "True Science Lab supplies compounds for in-vitro experiments, biochemical assays, receptor studies and analytical calibration. We have no clinic, no patients and no prescribers. Medical providers treat people under separate laws. Buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. Research grade means made and tested for laboratory work. Pharmaceutical grade means manufactured under GMP and approved by a regulator for clinical use. They are never interchangeable. Nothing from True Science Lab may be given to humans or animals by any route. From us, a laboratory gets sealed vials and analytical data. Published certificates are on the Certificates page; for any other lot, send us the lot number. A medical provider diagnoses and prescribes. We do neither, and nobody on our support team can advise on treatment. Search engines sometimes list medical practices beside laboratory suppliers, so the two are easy to mix up. Check what a site actually provides. We provide research materials and analytical data, and no medical service. A warning sign is easy to spot. No research supplier should recommend amounts for a person, treatment plans or health results, and you will find none of that here. The whole True Science Lab catalog is for in-vitro laboratory research, never for human or veterinary use."
  },
  {
    "id": "do-you-offer-bulk-wholesale-or-discount-pricing",
    "category": "ordering-and-payments",
    "question": "Are bulk, wholesale or military prices available?",
    "plainAnswer": "Yes, by three routes. Larger and repeat laboratory orders can be quoted individually. Eligible researchers who are service members, veterans, spouses or dependents can request a single-use 25% code for one order. US standard shipping is free once the products in an order reach $300. Send the compounds and quantities through the contact form, and our team replies with a written quote. Each volume order is priced individually. Tell us how often your laboratory expects to reorder, so the quote can reflect it. For several vials of one compound, check its product page for a 5-vial or 10-vial kit. Prices are shown there. Apply through the military discount page. Our support team reviews the ID photo by email and replies within 1–2 business days. The photo is not saved on this website."
  },
  {
    "id": "how-long-does-shipping-take",
    "category": "shipping-and-delivery",
    "question": "When will my order arrive?",
    "plainAnswer": "Allow 1–3 business days after payment clears for your order to leave us, Monday to Friday, excluding US federal holidays. Within the contiguous US, standard delivery then takes 2–4 business days and express takes 1–2. Standard US shipping is free when products total $300 or more. A custom synthesis order has its own timeline, given in the quotation. These are estimates, and weather or a carrier backlog can add time. The delivery options and their cost are shown at checkout before you place the order. The wait has two parts. The first runs from cleared payment to dispatch and is in our hands. The second starts when the carrier collects the parcel, so the service you pick at checkout sets its length."
  },
  {
    "id": "when-will-i-get-my-tracking-number-what-if-my-tracking-isnt-updating",
    "category": "shipping-and-delivery",
    "question": "When is my tracking link sent, and what if it stops updating?",
    "plainAnswer": "The link is emailed when your order ships, which is normally 1–3 business days after payment clears. You can also open the order in your account to find it there. If that window has passed and neither place shows a link, send us your order number. A newly sent link may show nothing until the carrier first scans the parcel. Later gaps of a day or two are common, especially across weekends and holidays. If nothing has moved for 5 business days, write to us through the contact form with your order number. We open a carrier trace, and a parcel verified as lost is replaced free of charge."
  },
  {
    "id": "how-discreet-is-the-packaging",
    "category": "shipping-and-delivery",
    "question": "How are orders packaged?",
    "plainAnswer": "Each order goes out in a plain outer box that carries no compound names. Inside, sealed vials sit in insulated packaging with cooling gel packs that limit heat in transit. The shipping label gives the carrier the delivery details it needs. Check the contents at your receiving dock, then move lyophilized vials to the laboratory freezer. Record the lot number from each label, since certificates are searched by it."
  },
  {
    "id": "my-package-is-delayed-is-it-considered-late",
    "category": "shipping-and-delivery",
    "question": "When should I report a delayed delivery?",
    "plainAnswer": "Report it when tracking has shown no movement for 5 business days. Use the contact form and include your order number so we can open a trace with the carrier. A shorter pause is usually ordinary transit, and weekends and US federal holidays do not count as business days. Count from the last scan, not from the order date. After dispatch, standard delivery takes 2–4 business days within the contiguous US. The trace settles what happens next. If the carrier finds the parcel, delivery continues; if it is verified lost, we send a free replacement."
  },
  {
    "id": "my-package-arrived-damaged-or-with-missing-or-wrong-items-what-do-i-do",
    "category": "shipping-and-delivery",
    "question": "How do I report damaged, missing or incorrect items in my order?",
    "plainAnswer": "Email orders@truesciencelab.com within 7 calendar days of delivery. Give the order number, a short summary and clear photos. The contact form cannot take files, so send the pictures by email. After we confirm the problem, you receive a free replacement or a full refund. Photograph the vial label with its lot number, the packing material and the outer box, including any dents or leaks. Those pictures let us compare what arrived with what was packed. Improper storage or handling after delivery is not covered, and opened or reconstituted vials can never be returned. The refund policy lists every exclusion."
  },
  {
    "id": "do-peptides-need-cold-or-ice-pack-shipping",
    "category": "shipping-and-delivery",
    "question": "Are orders packed with cooling gel packs?",
    "plainAnswer": "Yes. Vials go into insulated packaging with cooling gel packs, whichever delivery service you choose. The gel packs limit heat exposure on the way; they do not hold a fixed temperature. On arrival, move sealed lyophilized vials promptly to a laboratory freezer at −20°C. Dry powder holds up better than a solution because little water is left to drive breakdown. Sealed lyophilized vials normally tolerate a few days at ambient temperature. Ask your receiving dock to expect the parcel. Gel packs lose their cooling over time, so a box left unopened over a weekend protects the vials less."
  },
  {
    "id": "what-happens-if-my-package-is-lost-when-do-you-reship-or-refund",
    "category": "shipping-and-delivery",
    "question": "What is the rule for a parcel that is lost in transit?",
    "plainAnswer": "Use the contact form once tracking has not moved for 5 business days, and give your order number. We open a carrier trace. When the loss is verified, we send a free replacement. If the parcel turns up damaged instead, email photos within 7 calendar days of delivery for a free replacement or a full refund. Before you write, look at the last scan and check the delivery address on your order. A receiving dock or mail room may have signed for it. You do not need to order again or pay again while a trace is open. We deal with the carrier and write to you with the outcome."
  },
  {
    "id": "do-you-ship-internationally-do-you-ship-to-my-state",
    "category": "shipping-and-delivery",
    "question": "Which US states and other countries do you ship to?",
    "plainAnswer": "We ship from the United States to all 50 states and to selected other countries where export rules allow. Carriers need a street address, so we cannot deliver to P.O. boxes. If you are unsure whether your laboratory's location is served, ask us before you place the order. Free standard shipping applies to US orders with $300 or more of products. Orders to other countries pay the shipping cost shown at checkout. Outside the United States, the buyer pays any customs duties, import taxes and brokerage fees. The buyer must also confirm that local law permits importing research chemicals. Delays from customs inspections are not refundable."
  },
  {
    "id": "can-i-change-my-shipping-address-after-ordering",
    "category": "shipping-and-delivery",
    "question": "Can the delivery address be corrected later?",
    "plainAnswer": "Write to us through the contact form as soon as you notice the mistake, and include your order number. We can try to correct the address while the order is still unpacked. Packing may begin the next business day after payment clears. After dispatch, only the carrier can redirect a parcel, and it may not offer that for every service. Delays caused by a wrong address at checkout are not refundable. If you no longer need the order, ask us to cancel it. Cancellation brings a full refund until the order is packed, under the refund policy."
  },
  {
    "id": "are-your-peptides-third-party-tested",
    "category": "product-quality-and-coas",
    "question": "Who tests your research peptides?",
    "plainAnswer": "An independent third-party laboratory, using a sample from each lot. RP-HPLC measures purity and ESI-MS measures molecular mass. A certificate lists the product name, lot number, HPLC purity, mass result and analysis date. Published ones are on the Certificates page; ask us about any other lot. Each method covers a gap in the other. ESI-MS compares the measured mass with the mass expected for the compound. RP-HPLC separates the sample and shows how large the main peak is beside any impurities the detector can see."
  },
  {
    "id": "what-does-99-purity-actually-mean",
    "category": "product-quality-and-coas",
    "question": "How should 99% purity be read?",
    "plainAnswer": "On an HPLC trace, each substance the detector sees appears as a peak. Purity is the main peak's share of the combined area, so 99% means all other visible peaks add up to about 1%. Our release specification is ≥99% by HPLC. The figure on the certificate is the result for that lot. A specification is decided before any testing. A result comes from one measurement on one sample. When you compare suppliers, ask for the result and the lot number it belongs to, because a specification printed in a catalog cannot tell you what was measured. HPLC purity leaves out water, salts and net peptide content. It is also not a sterility test and not a safety finding. No purity figure, however high, makes a research compound suitable for use in humans or animals, and none of ours may be used that way."
  },
  {
    "id": "what-is-the-difference-between-hplc-and-mass-spectrometry",
    "category": "product-quality-and-coas",
    "question": "How do HPLC and mass spectrometry differ?",
    "plainAnswer": "HPLC sorts a sample into its parts and shows how much of the total peak area belongs to the main one. Mass spectrometry measures the molecules and compares the answer with the expected mass. An independent laboratory runs RP-HPLC and ESI-MS on a sample from each lot. Using both closes an obvious gap. A wrong compound could still show 99% purity on a chromatogram, and only its mass would give it away. A correct mass, on the other hand, says nothing about how much impurity is present. Sterility, endotoxin and water content need their own tests. So does any question about how a compound behaves in your assay."
  },
  {
    "id": "are-your-coas-batch-specific",
    "category": "product-quality-and-coas",
    "question": "Is a COA lot-specific?",
    "plainAnswer": "Yes. A certificate belongs to one lot of one product, and the lot number on it should match your vial label. Published certificates are on the Certificates page, searchable by compound or lot number without an account. For a lot you cannot find there, send us the number. Save a copy with your laboratory records when you find the right certificate. Method reports and audits often come months later, when the original vial may be gone."
  },
  {
    "id": "how-do-i-know-the-coa-matches-the-vial-i-received",
    "category": "product-quality-and-coas",
    "question": "How do I match a COA to my vial?",
    "plainAnswer": "Compare the lot number on the vial label with the lot number on the certificate. They should be identical, character for character. Then check that the product name agrees too. If either one differs, set the vial aside and contact us before using it. To find the right document, open the Certificates page and search by lot number or compound name. Published certificates can be read without an account. If your lot is not listed, send us the number exactly as printed, together with your order number. Our team will tell you which documents are available for it."
  },
  {
    "id": "how-do-i-verify-a-coa",
    "category": "product-quality-and-coas",
    "question": "How do I check a COA?",
    "plainAnswer": "Read five fields: product name, lot number, HPLC purity, mass spectrometry result and analysis date. The name and lot number must match your vial. Compare the purity figure with the ≥99% release specification, and the measured mass with the expected mass. You can calculate the expected mass from the sequence or formula and compare it yourself. ESI-MS ions often carry several charges, so compare masses, not m/z values. If a clear difference remains, send us the lot number. If the lot you hold is not on the Certificates page, contact us and quote the number on the label. We will tell you which documents are available."
  },
  {
    "id": "what-is-an-acceptable-purity-level-for-research-peptides",
    "category": "product-quality-and-coas",
    "question": "What HPLC purity does a peptide assay need?",
    "plainAnswer": "That is set by your method. A quantitative assay or a calibration standard usually needs higher purity than a first qualitative screen, because small impurities can shift the reading. Our release specification is ≥99% by HPLC. Set the limit in your own protocol, then compare it with the result on the lot's certificate. Purity and quantity are separate questions. HPLC purity compares peaks with one another. Net peptide content compares the peptide with everything else in the vial, including water, counterions and leftover solvent, so it is usually the lower of the two figures. If exact concentration matters, have net peptide content measured separately, for example by amino acid analysis. An HPLC figure alone cannot correct the concentration of a stock solution."
  },
  {
    "id": "can-i-send-a-sample-for-independent-testing-myself",
    "category": "product-quality-and-coas",
    "question": "May our lab have a vial tested independently?",
    "plainAnswer": "Yes. Any laboratory you choose may analyze the material you bought. Pick one that runs RP-HPLC and mass spectrometry on peptides, and give it a sealed vial with the lot number. Two laboratories seldom agree to the last decimal, so look at the size of the difference. An opened vial cannot be returned. Column type, gradient, detection wavelength and sample preparation all influence an HPLC result. Storage before the test matters as well, above all when the peptide has already spent time in solution. If the results clearly disagree, send your order number and lot number through the contact form, and we will ask for the report. Damaged, missing or wrong items must be reported within 7 calendar days of delivery under the refund policy."
  },
  {
    "id": "what-is-the-difference-between-research-grade-and-pharmaceutical-grade-peptides",
    "category": "product-quality-and-coas",
    "question": "How do research-grade and pharmaceutical-grade peptides differ?",
    "plainAnswer": "The two grades are never interchangeable. A pharmaceutical-grade product is manufactured under GMP and approved by a regulator for clinical use. A research-grade compound is made and tested for laboratory work only. Our catalog is research grade and must never be given to humans or animals. Before approving a medicine, an authority such as the FDA reviews its manufacturing, its clinical evidence and its label. Research compounds have had no such review. Nothing we sell has been evaluated, cleared or approved by the FDA, EMA or any medical authority. Purity does not close that gap. A chromatogram can show one clean peak yet say nothing about sterility, safety or legal status. Only a regulator can approve a product, whatever the results."
  },
  {
    "id": "do-you-offer-custom-synthesis",
    "category": "product-quality-and-coas",
    "question": "Can I order custom synthesis?",
    "plainAnswer": "Yes. Tell us the sequence, the quantity, the HPLC purity your method needs and any conjugation, amidation or acetylation. We reply with a quotation that states the price, the purity specification and the expected timeline. The material is for laboratory research only, under the same buyer rules as the catalog. The 1–3 business day dispatch window covers catalog stock only; a custom order follows the timeline in its quotation. Custom orders are also non-refundable, unless independent HPLC analysis shows purity below our ≥99% specification. The refund policy lists the other exclusions. Purchasing departments can ask us for a quotation, a W-9 form and the documents available for a lot. Name your institution, the compounds and the quantities in the first message."
  },
  {
    "id": "how-do-i-store-peptides-freezer-or-fridge-for-lyophilized-peptides",
    "category": "storage-and-handling",
    "question": "How should sealed lyophilized vials be stored in the laboratory?",
    "plainAnswer": "In a laboratory freezer at −20°C, sealed, dark and dry. Under those conditions lyophilized vials generally keep for 24 months or longer. An archive freezer at −80°C is optional for long-term holdings. Put new vials away promptly on arrival, and log the date and lot number. A laboratory refrigerator at 2–8°C is for peptides in solution, not for long-term storage of dry vials. The 24-month figure assumes −20°C throughout. Parcels travel with cooling gel packs, as the shipping policy describes, so have freezer space ready before the delivery arrives. Let a frozen vial stand at room temperature for 20–30 minutes before opening it. A cold vial draws moisture from the air onto the powder. Keep the remaining vials in the freezer, away from light."
  },
  {
    "id": "what-does-lyophilized-mean-why-does-it-arrive-as-powder",
    "category": "storage-and-handling",
    "question": "What is lyophilized powder, and why are peptides dried?",
    "plainAnswer": "Lyophilized means freeze-dried. The solution is frozen, then a vacuum draws off the ice as vapor, and a dry solid stays behind in the vial. We supply our peptides this way because they last far longer dry than they do dissolved. Many breakdown reactions in a peptide need water. With nearly all of it gone they slow sharply, so a sealed vial at −20°C generally keeps for 24 months or longer. Adding diluent reverses that. For a solution at 2–8°C in bacteriostatic water, around 28 days is a working reference, not a guarantee. Do not judge a vial by its powder. It may be a loose cake, a small pellet or a thin film that is hard to see. None of these shapes reflects purity. For that, read the HPLC figure on the lot's published certificate."
  },
  {
    "id": "my-peptide-didnt-fully-dissolve-or-looks-cloudy-is-it-bad",
    "category": "storage-and-handling",
    "question": "Why is my peptide solution cloudy or not fully dissolved?",
    "plainAnswer": "A cloudy solution needs a closer look, but it is not a purity result. Set it aside and keep it out of your assay. Then check four things: the solvent, the pH, the temperature and how the vial was mixed. The HPLC figure cannot explain why a solution is hazy. Plain water does not suit every sequence, and solubility is often lowest at the pH where a peptide has no net charge. Shaking adds foam, which can make a peptide clump, so let diluent run slowly down the inside wall and swirl. If the solution stays cloudy, contact us with the lot number, the diluent, the volume and the temperature you used. Reconstituted vials cannot be returned, so look up the solubility of a new compound first. The refund policy covers items that arrive damaged or wrong, reported within 7 calendar days of delivery."
  },
  {
    "id": "what-happens-if-you-dont-refrigerate-peptides",
    "category": "storage-and-handling",
    "question": "What does room temperature do to vials?",
    "plainAnswer": "Sealed lyophilized vials normally tolerate a few days at ambient temperature in transit. Weeks on a bench are another matter. The 24-month figure applies only to storage at −20°C, and warmth, light or moisture shortens it. The change is slow and gives no clear moment of failure. Sequence, heat and humidity all affect the loss, so one cutoff cannot fit all peptides. If a vial has been out of the freezer longer than a normal delivery, record how long and how warm, then confirm the material by analysis before relying on it. You cannot see the damage. Powder kept warm for weeks may look the same as powder from the freezer. A dated storage log for each lot tells you more than the vial does."
  },
  {
    "id": "what-is-the-shelf-life-of-lyophilized-versus-reconstituted-research-peptides",
    "category": "storage-and-handling",
    "question": "How long do sealed lyophilized vials last compared with peptide solutions?",
    "plainAnswer": "Dry, sealed vials generally keep for 24 months or longer in a laboratory freezer at −20°C, protected from light and damp. In solution the time is far shorter. At 2–8°C, around 28 days in bacteriostatic water is a working reference, not a guarantee. Plan your work around that difference. Leave vials dry until an experiment is scheduled, and prepare only the volume you expect to use. Write the date, diluent and concentration on each solution. The true limit depends on the sequence, the pH and the solvent, so set your discard date from stability data measured under your laboratory's conditions."
  },
  {
    "id": "how-fragile-are-reconstituted-peptides",
    "category": "storage-and-handling",
    "question": "Are peptide solutions less stable?",
    "plainAnswer": "Yes, much less stable than dry powder. Water restarts the breakdown reactions that freeze-drying slowed, and the pace depends on the sequence, the pH and the temperature. Handling counts too. Shaking creates foam, which can make a peptide clump, so swirl gently and avoid repeated freeze–thaw. Some amino acids are weak points. Methionine and cysteine can oxidize, and asparagine can deamidate. Warmth speeds up most of these reactions, an unsuitable pH can too, and the solution can stay clear. Treat a solution as working stock: keep it at 2–8°C, dark, and dated. Dry vials are for storage. The storage summary lists the conditions for each."
  },
  {
    "id": "is-the-30-day-rule-real",
    "category": "storage-and-handling",
    "question": "Is a 30-day limit fixed?",
    "plainAnswer": "No. A 30-day limit is a habit, and one number cannot fit all peptides in solution. Our working reference is around 28 days at 2–8°C in bacteriostatic water, which is not a guarantee either. The sequence, diluent, pH and temperature all move the real figure. Some peptides in a well-chosen buffer will outlast a month. Others, stored warm or at the wrong pH, can change within days. A calendar cannot tell the two apart, but a repeat HPLC run on the stored solution can. Use stability data for your own compound and diluent when you have it. When you do not, prepare smaller volumes, run a fresh control, and note in the method how old the solution was."
  },
  {
    "id": "can-i-freeze-a-reconstituted-vial",
    "category": "storage-and-handling",
    "question": "Can peptide solutions be frozen?",
    "plainAnswer": "Yes, ideally once only and in small portions. Repeated freeze–thaw harms peptides in solution, because each round can cause clumping and loss to the vial wall. For work in the near term, keep the solution at 2–8°C, away from light, and confirm how long it holds with your own stability data. Split the solution into single-use aliquots before it goes into the freezer. Label each tube with the compound, lot number, concentration and date. Thaw one at a time, and discard what is left instead of freezing it again. Whatever is still dry should stay sealed in the freezer at −20°C, since powder outlasts any solution. For a question about a particular compound, write to us through the contact form."
  },
  {
    "id": "do-you-offer-refunds-or-returns",
    "category": "returns-refunds-and-order-changes",
    "question": "How do returns and refunds work?",
    "plainAnswer": "You may send back unopened, unused vials in their original packaging within 14 days of delivery. Ask us for a Return Merchandise Authorization number first. You pay the return postage, and a 15% restocking and handling fee comes off the refund. Vials that have been opened, used or reconstituted cannot be returned. Once a seal is broken, nobody can confirm how the contents were stored or handled. A laboratory that received such a vial would have no handling record to rely on. The refund policy excludes opened, used or reconstituted vials, and products harmed by poor storage after delivery. Custom synthesis is refundable only if independent HPLC shows purity below 99%. Shipping fees come back only when the mistake was ours. Customs delays and incorrect addresses are not covered."
  },
  {
    "id": "can-i-cancel-or-modify-my-order",
    "category": "returns-refunds-and-order-changes",
    "question": "Can I change or cancel an order?",
    "plainAnswer": "Yes, until it is packed. Contact us with your order number before then and we refund the full amount. After packing, the return rules apply instead. Dispatch follows within one to three business days of cleared payment, so write as soon as you notice a problem. Custom synthesis follows its own schedule, and we give you the processing time when you order. Once the material is made, a refund depends on one test: independent HPLC showing purity below 99%. Raise any change before the work begins. For a new address, item or quantity, send support your order number and the correction. We can make changes only before packing, which may happen the next business day."
  },
  {
    "id": "what-if-my-order-never-arrives",
    "category": "returns-refunds-and-order-changes",
    "question": "What if a parcel goes missing?",
    "plainAnswer": "Write to us with the order number once tracking has shown no movement for 5 business days in a row. We open a trace with the carrier, which searches for the parcel and reports back. When the loss is verified, we ship a replacement free of charge. Check your tracking link before anything else. We email it when the order ships, and it also shows when you open the order in your account. Standard delivery takes 2–4 business days in the contiguous US, and express takes 1–2. Once tracking has stood still for 5 business days, send us the order number through the contact form."
  },
  {
    "id": "what-if-i-receive-the-wrong-item",
    "category": "returns-refunds-and-order-changes",
    "question": "The wrong item arrived. What now?",
    "plainAnswer": "Tell us within 7 days of delivery. Email the order number, a short summary and photos to orders@truesciencelab.com, since the contact form takes no attachments. Damaged and missing items follow the same steps. After we confirm the error, you receive a free replacement or a full refund. Photograph the vial label with its lot number, plus the outer box. Those pictures let us compare what you received with what your order called for. As you unpack, compare lot numbers with the published certificates. A vial holding a different compound from the one you ordered is a wrong item, so report it within 7 days. That error is ours, with no restocking fee."
  },
  {
    "id": "do-you-offer-shipping-insurance",
    "category": "returns-refunds-and-order-changes",
    "question": "Are shipments insured?",
    "plainAnswer": "We sell no separate insurance. Our shipping and refund policies apply: a shipment verified as lost is replaced free, and damage reported with photos within 7 days of delivery brings a free replacement or full refund. Shipping fees come back only when the error was ours. Glass vials are sealed with crimp caps and travel in insulated packaging with cooling gel packs. The outer box is plain and names no compounds. Inspect it at the receiving dock, and photograph any damage before you unpack the contents."
  },
  {
    "id": "how-long-do-refunds-take-to-appear",
    "category": "returns-refunds-and-order-changes",
    "question": "When will my refund show up?",
    "plainAnswer": "Most approved refunds appear on your original payment method within 5 to 10 business days. We issue the money promptly after approval. The rest of that time belongs to your bank or card company, which decides when the credit shows on your statement. An unopened return takes longer from start to finish, because the vials must reach us and pass a check first. The 5 to 10 business days count from approval, not from the day you mail the parcel. If 10 business days pass without a credit, send us your order number and we will check."
  },
  {
    "id": "what-does-research-use-only-mean",
    "category": "legality-and-research-use",
    "question": "How is \"research use only\" defined?",
    "plainAnswer": "Material with this label is sold for laboratory work and must not be used in humans or animals. The phrase states intended use, which federal law weighs when judging how a product is marketed. FDA treats marketing unapproved products for human use as a violation, regardless of the label. The words give neither seller nor buyer any special legal permission. Under the Federal Food, Drug, and Cosmetic Act, a product promoted to treat, prevent or cure a condition in people is a drug. To our understanding, selling it without approval breaks that law even when the label says research use only. Claims made on a page or in a message count too. This is general information, not legal advice. Our own rules add to this. Every item ships for laboratory research, and buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. We do not answer questions about personal use of any compound. Health questions belong with a licensed clinician."
  },
  {
    "id": "what-does-for-research-use-only-imply-about-safety-and-efficacy",
    "category": "legality-and-research-use",
    "question": "Does \"research use only\" say anything about safety or efficacy?",
    "plainAnswer": "No. The label states intended use and makes no claim that a compound is safe or effective in people. Our products are not FDA-approved. Approval examines one specific product, its indication and its label. A purity result from a laboratory sample answers none of those questions. A certificate of analysis covers measurement: HPLC purity and the mass spectrometry result for one lot. HPLC purity is not a sterility test or safety finding. The certificate makes no claim about effects in people. The regulatory record does not fill that gap. When an advisory committee reviewed seven peptides in July 2026, FDA staff scientists advised against all of them. The committee's own votes are advice to the agency and approve nothing. We report both as they stand and add no view of our own. A committee vote, a certificate and a laboratory result each answer a narrow question, and none of them shows that a compound is safe or effective in people."
  },
  {
    "id": "why-wont-you-provide-dosing-or-usage-instructions",
    "category": "legality-and-research-use",
    "question": "Why is no dosing or usage advice given?",
    "plainAnswer": "Such instructions would describe use in people, and no product here is for use in or on a person. Giving them would also break the terms every order ships under. What we publish is laboratory information on storing vials and preparing solutions. Anyone with a health question should ask a licensed clinician. Identity is a second reason. In July 2026, FDA staff told the committee that multiple materials sold as BPC-157 held different active molecules. A name on a label does not establish what a vial contains, so laboratories should confirm identity before any experiment. We do publish storage and handling information for the bench. It covers freezer temperature, reconstitution and expected shelf life, all of which concern a material in a vial. None of it is guidance for giving a compound to humans or animals."
  },
  {
    "id": "can-anyone-buy-research-only-peptides",
    "category": "legality-and-research-use",
    "question": "Who may buy research peptides?",
    "plainAnswer": "Every buyer must be 21 or older and also a trained researcher, laboratory technician or institutional buyer. Buyers confirm both points themselves. Orders ship for in-vitro laboratory research only, and no compound may be given to humans or animals by any route. Federal and state rules can add limits. At the federal level, our products are not FDA-approved. To our understanding, the Controlled Substances Act does not schedule these compounds either, so drug-scheduling rules do not cover them. That describes how they are classified and permits no use in people. State law is a separate question with varying answers. Some states control possession or sale of unapproved substances more strictly than federal law does, and a few restrict which types of entity may buy them. Look up the rules where your laboratory is located. Sports bodies set rules of their own. In the World Anti-Doping Agency list, BPC-157 falls under S0, the category for non-approved substances, and USADA has published a warning about it. Those rules concern use by people, which our terms forbid. These materials are never for athletes or anyone else to use."
  },
  {
    "id": "do-i-need-a-license-or-lab-affiliation-to-order",
    "category": "legality-and-research-use",
    "question": "Is a lab affiliation or license required?",
    "plainAnswer": "Buyers must be 21+ and trained researchers, laboratory technicians or institutional buyers. To our understanding, no federal license or DEA registration is needed, since our products are neither approved drugs nor scheduled substances. Check state law before ordering. The lack of a license rule does not authorize any particular use of a compound. It follows from where these substances sit: outside the approved-drug pathway and outside the controlled-substance schedules. Every order remains under research use only terms, which exclude human and veterinary use. States can go further than federal law, and a handful set conditions for purchasing unapproved substances. Read FDA.gov for the federal position. For state rules, ask your state board or the attorney general. This is not legal advice."
  },
  {
    "id": "are-peptides-legal-to-buy-in-the-us-in-2026",
    "category": "legality-and-research-use",
    "question": "Can US labs lawfully buy peptides in 2026?",
    "plainAnswer": "Research peptides are sold for laboratory use only and are not FDA-approved drugs. To our understanding, federal law in 2026 does not prohibit buying them for that use, and they are not controlled substances. Under the Federal Food, Drug, and Cosmetic Act, selling an unapproved product for human use is a violation. States can add conditions. What made news in 2026 was pharmacy compounding. FDA took twelve peptides off Category 2 of its interim 503A list on April 22, 2026. An advisory committee then recommended six of the seven substances it reviewed on July 23 and 24 for the 503A Bulks List. No peptide became an approved drug as a result, and laboratory materials remain for research use only. Purpose decides the legal question. We sell these compounds as laboratory materials, never for use in people. Marketing any of them for human use would break federal law, and regulators act on that conduct. Requirements also vary by state, and a few apply tighter rules to unapproved substances than the federal government does. No single answer covers every laboratory, so confirm your own state's position with its regulator or an attorney."
  },
  {
    "id": "what-are-the-regulations-surrounding-the-purchase-of-research-peptides-in-the-us",
    "category": "legality-and-research-use",
    "question": "Which US regulations apply when a laboratory purchases research peptides?",
    "plainAnswer": "Three sets of rules apply. The Federal Food, Drug, and Cosmetic Act says what a drug is and controls marketing claims. Within it, section 503A deals with pharmacy compounding, which is separate from research supply. State law can add requirements. Our own terms also bar any use in humans or animals. Section 503A is often misread. It covers what licensed pharmacies may prepare against a valid patient prescription. A substance joins the 503A Bulks List, published at 21 CFR 216.23, only through rulemaking. To our understanding, it does not regulate research suppliers or the laboratories that purchase from them. Suppliers do answer to marketing law. Promoting a product to treat, prevent or cure a condition in people makes it a drug in federal terms, and drugs need approval. Our products are not FDA-approved, so we make no such claim. Sport keeps its own prohibited lists, through the World Anti-Doping Agency and USADA, separate from federal and state law. Those lists concern people, not laboratory work. Our materials are never for use by athletes or anyone else."
  },
  {
    "id": "is-it-illegal-to-sell-research-peptides",
    "category": "legality-and-research-use",
    "question": "Can research peptides be sold lawfully?",
    "plainAnswer": "To our understanding, federal law does not prohibit selling these compounds for lab research. Selling them for human use is illegal. Under the Federal Food, Drug, and Cosmetic Act, marketing a product to treat, prevent or cure a condition in people makes it a drug. Without approval, the law's misbranding and unapproved new drug provisions apply. Enforcement tends to focus on what a seller says. FDA warning letters usually quote claims from a website, an email or a social media account. Our products are never for use in people or animals, so our staff give no advice on it. Mislabeled material is a separate concern. FDA staff said at the July 2026 advisory committee meeting that multiple products sold as BPC-157 contained different active molecules. Match each vial's lot number to its published certificate, or send us that number if none is listed. True Science Lab sells under research use only terms, makes no human-use claims and gives no dosing guidance. That is our policy, and to our understanding it follows what federal law requires of a seller."
  },
  {
    "id": "are-there-penalties-for-buying-or-selling-research-peptides-online-in-the-us",
    "category": "legality-and-research-use",
    "question": "What penalties apply to selling or buying research peptides online in the US?",
    "plainAnswer": "Penalties are aimed mainly at sellers who market for human use. FDA can send warning letters, seek injunctions, seize products and refer cases for prosecution. Customs can seize imported goods. Buyers should check which federal and state rules apply to them. This is general information, not legal advice. FDA's Category 2 record is an example. Between 2023 and 2026 the agency relied on the significant safety risk designation to act against compounders who distributed those substances. Each time the trigger was something done: a preparation, a sale or a claim. Anti-doping penalties come from sports bodies, not from FDA or a court. They concern use or possession by an athlete, and no athlete or other person may use the materials we sell. The regulatory position is still changing, so treat these answers as general information, not legal advice. Check FDA.gov for the current federal position and ask a qualified attorney about your own case."
  },
  {
    "id": "can-i-legally-import-research-peptides-for-personal-use-in-the-united-states",
    "category": "legality-and-research-use",
    "question": "Can research peptides be imported into the United States?",
    "plainAnswer": "Imports face two checks. Unapproved drugs from abroad can be refused entry by FDA and held or seized by Customs and Border Protection. No general right to import for personal use covers these compounds. FDA's policy on that subject is narrow enforcement discretion, creates no entitlement and clears no class of unapproved substances. We do not supply for personal use. Orders leave facilities in the United States for laboratory work by qualified researchers only. Overseas sourcing adds an identity question. In July 2026, FDA described a lack of standardization in this market, and the concern grows when a foreign source cannot be verified. Before using any material, a laboratory should hold an independent test result that matches its lot number."
  },
  {
    "id": "what-did-the-july-2026-pcac-vote-actually-change",
    "category": "legality-and-research-use",
    "question": "What changed after the July 2026 PCAC vote?",
    "plainAnswer": "The law did not change. FDA gained a recommendation: its Pharmacy Compounding Advisory Committee reviewed seven peptides on July 23 and 24, 2026 and supported adding six to the 503A Bulks List. Those votes do not bind FDA. The agency has made no final determination, and 21 CFR 216.23 lists none of the six. Three events were often reported as one. In April, substances left Category 2. In July, a committee made recommendations. The third, a place on the 503A Bulks List, needs notice-and-comment rulemaking, and none had opened when this answer was reviewed. Each differs in legal effect. On day one BPC-157, KPV and TB-500 each received 8 votes to 6 with one abstention, and MOTS-c received 7 to 5 with two. On day two, Epitalon and Semax were recommended. Emideltide, also called DSIP, fell short at 6 to 7 with one abstention. The committee and FDA's own scientists disagreed. Staff had advised against listing any of the seven substances, yet six received a recommendation. The vote remains advice to the agency, not evidence that a compound is safe or effective. FDA decides what happens next. It reads the recommendations and public comment, then chooses whether to start rulemaking. One legal analysis estimates eight to twelve months for that cycle, and other published estimates are longer. Some analysts expect informal enforcement discretion before then, which would have less legal weight than a finished rule and approve no drug. Compounding rules concern pharmacies that prepare substances for patient prescriptions. They do not change how our products may be used. Before and since the vote, True Science Lab has supplied them for laboratory research use only."
  },
  {
    "id": "is-bpc-157-legal-in-2026",
    "category": "legality-and-research-use",
    "question": "How is BPC-157 regulated?",
    "plainAnswer": "BPC-157 is neither an FDA-approved drug nor a controlled substance. To our understanding, federal law does not prohibit its sale for laboratory research. Marketing it for human use violates the Federal Food, Drug, and Cosmetic Act. The 2026 changes concerned pharmacy compounding and approved nothing. Two steps are complete. On April 22, 2026, FDA took BPC-157 off Category 2 because its nominations had been withdrawn. On July 23, 2026, the advisory committee voted 8 to 6, with one abstention, to recommend it for the 503A Bulks List. A third step, the listing itself, has not happened. A recommendation is not a rule. BPC-157 can enter 21 CFR 216.23 only after FDA completes notice-and-comment rulemaking, and until then licensed pharmacies have no clear authority to compound it. Drug approval is as far away as it was in 2023. We supply it for laboratory research only. The World Anti-Doping Agency also lists BPC-157 under S0, for non-approved substances, and USADA has published a warning. Our material is never for use by athletes or anyone else, whatever FDA decides."
  },
  {
    "id": "is-tb-500-legal-in-2026",
    "category": "legality-and-research-use",
    "question": "How is TB-500 regulated?",
    "plainAnswer": "TB-500, a thymosin beta-4 related peptide, is not FDA-approved and not a scheduled substance. FDA took it off Category 2 on April 22, 2026. On July 23, 2026 the advisory committee voted 8 to 6, with one abstention, to recommend it. It is not on the 503A Bulks List. An advisory recommendation is not an approval. TB-500 is not FDA approved for any use. Whatever happens with the compounding rules, we supply it for laboratory research only, and it must never be used in humans or animals. As with BPC-157, only completed rulemaking could add TB-500 to the list."
  },
  {
    "id": "is-ghk-cu-legal-in-2026",
    "category": "legality-and-research-use",
    "question": "How is GHK-Cu regulated?",
    "plainAnswer": "FDA handles GHK-Cu as two entries, divided by route. Injectable GHK-Cu left Category 2 on April 22, 2026. Non-injectable GHK-Cu is in Category 1, which means under evaluation with interim enforcement discretion. Neither is an FDA-approved drug. We supply GHK-Cu for laboratory research only. The Category 1 entry was removed and then restored. FDA took both forms out of their categories on April 22 after nominations were withdrawn. On May 5, 2026, a nominator explained that only its injectable nomination should have been withdrawn. A revision dated May 14, 2026 put GHK-Cu, except for injectable routes, back in Category 1. The July hearing covered neither form. Both are due at a second advisory committee meeting before the end of February 2027, with Cathelicidin LL-37, Dihexa acetate, PEG-MGF and Melanotan II. Category 1 is a form of enforcement discretion, not approval, and not a place on the 503A Bulks List."
  },
  {
    "id": "are-research-peptides-fda-approved",
    "category": "legality-and-research-use",
    "question": "Are these peptides FDA approved?",
    "plainAnswer": "No. Our products are not FDA-approved, and no peptide in our regulatory timeline is an approved drug. Approval covers one finished product, including its indication, manufacturing process and label. Peptides sold for research use have not had that review, and the 2026 compounding news did not alter that. Compounding and approval are different pathways. If a substance joins the 503A Bulks List, licensed pharmacies may prepare it against a valid prescription, and the listing says nothing about clinical benefit. Drug approval demands far more evidence. None of the peptides reviewed in July 2026 has met that standard, so do not read a compounding headline as an approval. Go to the official document. FDA posts its changes at fda.gov, the Federal Register publishes proposed and final rules, and 21 CFR 216.23 holds the current list. Be careful with summaries that say approved, unbanned or legalized, because one word cannot describe several separate stages. Whatever FDA decides, True Science Lab supplies every compound for laboratory research use only, never for human or veterinary use."
  }
];
