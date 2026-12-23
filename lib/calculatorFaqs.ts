import type { FAQItem } from "@/components/FAQSection";

// Complete 12 Reconstitution FAQs matching user's document
export const CALCULATOR_FAQS: FAQItem[] = [
  {
    question: "What is reconstitution?",
    answer:
      "It means returning a freeze-dried peptide to solution by dissolving it in an exact volume of liquid, called the diluent. The amount on the label is fixed; the diluent volume is the laboratory's choice. Dividing the first by the second gives the concentration in mg/mL.",
  },
  {
    question: "Which formula gives peptide concentration?",
    answer:
      "Divide milligrams in the vial by milliliters of diluent to get mg/mL. Multiply that answer by 1,000 for mcg/mL. For example, 10 mg in 2 mL is 5 mg/mL, the same as 5,000 mcg/mL.",
  },
  {
    question: "How does diluent volume change a 5 mg vial's mg/mL?",
    answer:
      "The right volume depends on the concentration the assay needs. In a 5 mg vial, 1 mL makes 5 mg/mL, 2 mL makes 2.5 mg/mL and 3 mL makes about 1.67 mg/mL. A more dilute solution gives transfer volumes that are easier to measure. A more concentrated one needs a finer pipette.",
  },
  {
    question: "How does diluent volume change a 10 mg vial's mg/mL?",
    answer:
      "The diluent volume decides the result. A 10 mg vial reaches 10 mg/mL in 1 mL, 5 mg/mL in 2 mL and 3.33 mg/mL in 3 mL. Choose the one that gives transfer volumes your pipettes can measure accurately for the planned assay.",
  },
  {
    question: "Will extra diluent lower the concentration?",
    answer:
      "Yes. The peptide amount is fixed, so each added milliliter makes the solution more dilute. Twice the diluent gives half the concentration, and half the diluent gives twice the concentration. Both cases leave the total peptide in the vial unchanged.",
  },
  {
    question: "How stable is a reconstituted peptide at 2–8°C?",
    answer:
      "In bacteriostatic water at 2–8°C and away from light, around 28 days is a working reference rather than a guarantee. The sequence, the solvent and handling change the real figure, so rely on your laboratory's own stability data. Write the concentration and preparation date on each vial.",
  },
  {
    question: "Should peptide solutions be frozen?",
    answer:
      "Frozen storage at −20°C or below suits the sealed, dry powder. Solutions are better kept at 2–8°C, since ice crystals and repeated freeze–thaw can make a peptide unfold and clump. Where freezing is unavoidable, split the solution into single-use aliquots beforehand and thaw each portion once.",
  },
  {
    question: "How does bacteriostatic water differ from sterile water?",
    answer:
      "Both start as sterile water. The bacteriostatic version also contains 0.9% benzyl alcohol, which slows bacterial growth, so it suits stock solutions sampled over several days. Without a preservative, an opened container of sterile water serves a single preparation.",
  },
  {
    question: "Why swirl a vial instead of shaking it?",
    answer:
      "Shaking whips in air, and a peptide can unfold and clump where air meets liquid. Slow swirling keeps foam low. If cloudiness or particles remain, set the solution aside and check solvent, pH, temperature and mixing before it goes into an assay.",
  },
  {
    question: "How is mg/mL defined?",
    answer:
      "It stands for milligrams per milliliter, the peptide mass present in one milliliter of solution. At 5 mg/mL, every 1 mL of solution holds 5 mg. It is a ratio, not the total in the vial.",
  },
  {
    question: "How many micrograms (mcg) make one milligram (mg)?",
    answer:
      "There are 1,000 micrograms in a milligram, so divide by 1,000: 200 mcg is 0.2 mg and 500 mcg is 0.5 mg. To reverse it, multiply.",
  },
  {
    question: "Does the calculator give any usage guidance?",
    answer:
      "No. It does concentration and volume arithmetic: labeled mass over diluent volume, and the volume that holds a sample mass you enter. It gives no guidance on use, dosing or administration. This laboratory reference is for research only, never for human or veterinary use.",
  },
];

