// India Medications Database
// Extracted from fever-calculator-india repository

export interface Medication {
  id: string;
  name: string;
  nameHindi?: string;
  ingredient: string;
  concentration: number;
  concentration2?: number; // For combination medications
  concentrationUnit?: string;
  volume?: number;
  unit?: string;
  form: 'drops' | 'syrup' | 'suppository';
  image: string;
  ageRestriction?: string;
  weightRange?: string;
  minAge?: number;
  dualIngredient?: boolean;
}

export const medicationsIndia = {
  paracetamol: [
    {
      id: 'crocin_drops',
      name: 'Crocin Baby Drops',
      nameHindi: 'क्रोसिन बेबी ड्रॉप्स',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/india/crocin_baby_drops.png',
      ageRestriction: 'For infants'
    },
    {
      id: 'crocin_120',
      name: 'Crocin 120 Suspension',
      nameHindi: 'क्रोसिन 120 सस्पेंशन',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/crocin_120.png',
      ageRestriction: 'Up to 5 years'
    },
    {
      id: 'crocin_240',
      name: 'Crocin 240 Suspension',
      nameHindi: 'क्रोसिन 240 सस्पेंशन',
      ingredient: 'Paracetamol',
      concentration: 240,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/crocin_240.png'
    },
    {
      id: 'calpol_250',
      name: 'Calpol 250 Suspension',
      nameHindi: 'कैलपोल 250 सस्पेंशन',
      ingredient: 'Paracetamol',
      concentration: 250,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/calpol_250.jpg'
    },
    {
      id: 'dolo_syrup',
      name: 'Dolo Syrup',
      nameHindi: 'डोलो सिरप',
      ingredient: 'Paracetamol',
      concentration: 250,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/dolo_250.jpg'
    }
  ],
  ibuprofen: [
    {
      id: 'ibugesic_syrup',
      name: 'Ibugesic Syrup',
      nameHindi: 'इबुजेसिक सिरप',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/ibugesic_syrup.jpg',
      ageRestriction: '6 months and above',
      minAge: 0.5
    },
    {
      id: 'brufen_junior',
      name: 'Brufen Junior Suspension',
      nameHindi: 'ब्रूफेन जूनियर सस्पेंशन',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/brufen_junior.webp',
      ageRestriction: '6 months and above',
      minAge: 0.5
    }
  ],
  combination: [
    {
      id: 'combiflam_suspension',
      name: 'Combiflam Suspension',
      nameHindi: 'कॉम्बिफ्लेम सस्पेंशन',
      ingredient: 'Ibuprofen + Paracetamol',
      concentration: 100, // Ibuprofen
      concentration2: 162.5, // Paracetamol
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/combiflam_suspension.jpg',
      ageRestriction: '6 months and above',
      minAge: 0.5,
      dualIngredient: true
    },
    {
      id: 'ibugesic_plus',
      name: 'Ibugesic Plus Syrup',
      nameHindi: 'इबुजेसिक प्लस सिरप',
      ingredient: 'Ibuprofen + Paracetamol',
      concentration: 100, // Ibuprofen
      concentration2: 162.5, // Paracetamol
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/ibugesic_plus.jpg',
      ageRestriction: '6 months and above',
      minAge: 0.5,
      dualIngredient: true
    },
    {
      id: 'brufen_p_junior',
      name: 'Brufen P Junior',
      nameHindi: 'ब्रुफेन पी जूनियर',
      ingredient: 'Ibuprofen + Paracetamol',
      concentration: 100, // Ibuprofen
      concentration2: 162.5, // Paracetamol
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/india/brufen_p_junior.jpg',
      ageRestriction: '6 months and above',
      minAge: 0.5,
      dualIngredient: true
    }
  ],
  suppositories: {
    paracetamol: [
      {
        id: 'suppol_baby',
        name: 'Suppol Baby',
        nameHindi: 'सपोल बेबी',
        ingredient: 'Paracetamol',
        concentration: 80,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/india/suppol_baby.jpg',
        weightRange: '6-10 kg',
        ageRestriction: 'For infants'
      },
      {
        id: 'suppol_child',
        name: 'Suppol Child',
        nameHindi: 'सपोल चाइल्ड',
        ingredient: 'Paracetamol',
        concentration: 170,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/india/suppol_child.jpg',
        weightRange: '11-15 kg',
        ageRestriction: 'For children'
      },
      {
        id: 'suppol_250',
        name: 'Suppol 250',
        nameHindi: 'सपोल 250',
        ingredient: 'Paracetamol',
        concentration: 250,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/india/suppol_250.jpg',
        weightRange: '16-25 kg',
        ageRestriction: 'For older children'
      }
    ],
    diclofenac: [
      {
        id: 'jonac_12_5',
        name: 'Jonac 12.5',
        nameHindi: 'जोनाक 12.5',
        ingredient: 'Diclofenac',
        concentration: 12.5,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/india/jonac_12_5.jpg',
        weightRange: '10-15 kg',
        ageRestriction: 'For children over 1 year'
      },
      {
        id: 'jonac_25',
        name: 'Jonac 25',
        nameHindi: 'जोनाक 25',
        ingredient: 'Diclofenac',
        concentration: 25,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/india/jonac_25.jpg',
        weightRange: '15-20 kg',
        ageRestriction: 'For older children'
      }
    ]
  }
};

// Dosage calculation functions
export function calculateParacetamolDose(weightKg: number): number {
  // 10-15 mg/kg per dose (using 15mg/kg for standard dose)
  return Math.round((weightKg * 15) / 5) * 5; // Round to nearest 5mg
}

export function calculateIbuprofenDose(weightKg: number): number {
  // 5-10 mg/kg per dose (using 10mg/kg for standard dose)
  return Math.round((weightKg * 10) / 5) * 5; // Round to nearest 5mg
}

export function calculateVolume(
  doseInMg: number,
  concentration: number,
  concentrationUnit: string
): number {
  if (concentrationUnit.includes('/5ml')) {
    return Number(((doseInMg / concentration) * 5).toFixed(1));
  } else if (concentrationUnit.includes('/1ml')) {
    return Number((doseInMg / concentration).toFixed(1));
  } else {
    return Number((doseInMg / concentration).toFixed(1));
  }
}
