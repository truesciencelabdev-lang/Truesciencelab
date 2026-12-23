import type { BlogPost } from "./types/blog";

export const DEFAULT_RESEARCH_BLOGS: BlogPost[] = [
  {
    id: "reading-peptide-coa",
    slug: "how-to-read-a-peptide-certificate-of-analysis",
    title: "Reading a Peptide Certificate of Analysis (COA): HPLC Traces, Mass Results & Lot Checks",
    status: "published",
    category: "Analytical Verification",
    publishedAt: "2026-12-12T12:00:00.000Z",
    updatedAt: "2026-12-12T12:00:00.000Z",
    readTime: "5 min read",
    featuredImage: {
      id: "media-trl-blog-hplc",
      url: "/assets/blogs/hplc-autosampler-carousel.jpg",
      alt: "Ring-shaped HPLC sample tray holding amber and clear glass vials",
    },
    excerpt:
      "How to match the lot number, read the HPLC purity figure, and compare measured mass with expected mass.",
    keyTakeaways: [
      {
        text: "Before anything else, compare the lot number on the vial label with the one printed on the certificate.",
      },
      {
        text: "On an RP-HPLC trace at 214 nm, one dominant, narrow peak means few deletion or oxidation products were detected beside it.",
      },
      {
        text: "ESI-MS charge states ([M+2H]2+, [M+3H]3+) give the measured mass, which should match the expected molecular mass of the peptide.",
      },
      {
        text: "Lyophilized powder also holds counter-ions and moisture, so peptide content is below total weight.",
      },
    ],
    shortAnswer:
      "Work through a peptide certificate in three steps: (1) match its lot number to the vial in hand, (2) read the RP-HPLC main-peak area against the ≥99.0% release specification, and (3) check that the measured ESI-MS mass agrees with the expected molecular mass.",
    introScope:
      "A reference for laboratory staff reading a True Science Lab certificate for themselves before setting up an assay.",
    structuredSections: [
      {
        id: "section-lot-matching",
        heading: "Checking Vial & Lot Details",
        subsections: [
          {
            heading: "Lot-Number Matching",
            content:
              "The lot number is printed on the vial label. Before you prepare a stock solution, search for it on the Certificates page. Only published certificates appear there; for any other lot, contact us with the number.",
          },
          {
            heading: "Checking the Powder",
            content:
              "The sealed vial should hold a cake, pellet or film, white to off-white (blue for copper peptides), without discoloration or damp clumps.",
          },
        ],
      },
      {
        id: "section-chromatogram-mass",
        heading: "Reading Purity & Mass Results",
        subsections: [
          {
            heading: "HPLC Peak-Area Purity",
            content:
              "In RP-HPLC, a C18 column separates the peptide from synthesis by-products. Purity is the main peak's share of total area at 214 nm, judged against the ≥99.0% release specification.",
          },
          {
            heading: "Molecular Mass Check",
            content:
              "Different peptides can leave the column at nearly the same time. ESI-MS adds a second check by comparing the measured mass with the calculated mass.",
          },
        ],
      },
    ],
    limitations: [
      { text: "HPLC purity covers peptide-related peaks only, leaving counter-ions, water and salts unmeasured." },
      { text: "A certificate documents laboratory research material and does not support any clinical use." },
    ],
    faqs: [
      {
        question: "How do I find the certificate for a True Science Lab vial?",
        answer:
          "Enter a compound or lot number on the Certificates page (/certificates). If yours is missing, contact us.",
      },
      {
        question: "Why does one peptide give several m/z peaks in ESI-MS?",
        answer:
          "A larger peptide can carry +2, +3 or +4 charges. Each state gives its own peak; all convert to one molecular mass.",
      },
    ],
  },
  {
    id: "lyophilized-reconstitution-storage",
    slug: "lyophilized-peptide-storage-and-reconstitution",
    title: "Lyophilized Peptide Storage & Preparation for Assays",
    status: "published",
    category: "Lab Protocols",
    publishedAt: "2026-12-04T12:00:00.000Z",
    updatedAt: "2026-12-04T12:00:00.000Z",
    readTime: "5 min read",
    featuredImage: {
      id: "media-trl-blog-reconstitution",
      url: "/assets/blogs/pipette-lyophilized-rack.jpg",
      alt: "Gloved hands pipetting into racked glass vials of white powder",
    },
    excerpt:
      "How freeze-drying, storage at -20°C, diluent choice and gentle swirling help protect the peptide.",
    keyTakeaways: [
      {
        text: "Give a frozen vial 20–30 minutes at room temperature before opening, to keep condensation off the powder.",
      },
      {
        text: "Run the diluent slowly down the inner wall, then swirl gently. Shaking causes foam and can make peptides clump.",
      },
      {
        text: "Freeze sealed lyophilized vials at -20°C. Keep solutions at 2°C–8°C. Protect both from light.",
      },
    ],
    shortAnswer:
      "Store sealed lyophilized vials in a laboratory freezer at -20°C. Before opening one, let it reach room temperature. Add diluent slowly along the inner wall, swirl until clear, and keep the solution at 2°C–8°C.",
    introScope:
      "Bench notes on keeping a peptide stable, from the vial's arrival to the last assay.",
    structuredSections: [
      {
        id: "section-freeze-dried-stability",
        heading: "Dry Powder Keeps Longer Than Solution",
        subsections: [
          {
            heading: "Slowing Chemical Breakdown",
            content:
              "Freeze-drying under vacuum removes most of the water. In the dry solid, methionine oxidation, deamidation and amide-bond hydrolysis run much more slowly.",
          },
          {
            heading: "Matching Diluent to Assay",
            content:
              "Assay buffer or sterile water suits work finished in one session; bacteriostatic water (0.9% benzyl alcohol) suits refrigerated multi-day stocks. Hydrophobic sequences may need a little DMSO before the buffer.",
          },
        ],
      },
    ],
    limitations: [
      { text: "Benzyl alcohol can disturb primary cells, so include a diluent-only control in the assay." },
      { text: "Each freeze-thaw cycle can degrade dissolved peptide; freeze stocks only in single-use, low-bind tubes." },
    ],
    faqs: [
      {
        question: "How do I work out a reconstituted concentration?",
        answer:
          "Enter vial mass and diluent volume in our Peptide Calculator (/peptide-calculator) for mg/mL and transfer volumes.",
      },
      {
        question: "How many days can peptide solutions be kept at 2°C–8°C?",
        answer:
          "About 28 days in bacteriostatic water is a working reference; check your own stability data.",
      },
    ],
  },
  {
    id: "cellular-receptor-assay-design",
    slug: "in-vitro-receptor-kinetics-and-assay-design",
    title: "Planning In-Vitro Peptide Receptor Assays in Microplates",
    status: "published",
    category: "Pathway Research",
    publishedAt: "2026-11-26T12:00:00.000Z",
    updatedAt: "2026-11-26T12:00:00.000Z",
    readTime: "6 min read",
    featuredImage: {
      id: "media-trl-blog-microscopy",
      url: "/assets/blogs/microscope-assay-plate.jpg",
      alt: "Microscope objectives above a clear plastic plate with many small wells",
    },
    excerpt:
      "Limiting peptide loss to plastic, diluting accurately, and keeping receptor-binding baselines steady between plates.",
    keyTakeaways: [
      {
        text: "Very dilute peptide, at nanomolar or picomolar levels, can stick to polystyrene and polypropylene. Low-bind plates or a carrier buffer limit the loss.",
      },
      {
        text: "Fresh serial dilutions from a single stock help keep concentration-response curves from drifting.",
      },
      {
        text: "A ≥99.0% RP-HPLC release specification limits by-products that could distort enzyme-kinetics and GPCR readouts.",
      },
    ],
    shortAnswer:
      "Use low-bind labware so less peptide is lost to surfaces, make serial dilutions fresh, and choose compounds with a ≥99.0% HPLC specification to limit interference from impurities.",
    introScope:
      "Practical points for investigators planning receptor-binding, imaging or cell-culture experiments with synthetic peptides.",
    structuredSections: [
      {
        id: "section-adsorption-controls",
        heading: "Keeping the Working Concentration Accurate",
        subsections: [
          {
            heading: "Tips, Plates and Buffers",
            content:
              "Below micromolar levels, amphipathic or positively charged peptides cling to ordinary tips and plates. Low-retention tips and a buffer with BSA or surfactant help hold the planned concentration.",
          },
          {
            heading: "How Impurities Can Shift EC50",
            content:
              "If 3–5% of a sample is truncated or oxidized, that fraction may block or partly activate receptors, shifting EC50 and adding plate-to-plate scatter.",
          },
        ],
      },
    ],
    limitations: [
      { text: "These notes apply to in-vitro and biochemical research only, never human or animal use." },
      { text: "Each receptor family and detection method calls for its own pH and carrier protein." },
    ],
    faqs: [
      {
        question: "How does ≥99.0% HPLC purity help receptor assays?",
        answer:
          "Fewer competing deletion sequences are present, so concentration-response curves are more reproducible.",
      },
      {
        question: "Where are True Science Lab research compounds listed?",
        answer:
          "The Research Compounds page (/shop) shows the full catalog. Open any product for details.",
      },
    ],
  },
];
