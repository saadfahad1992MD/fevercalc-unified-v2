// Nigeria Medications Database
// Extracted from fever-calc-nigeria repository

export interface Medication {
  id: string;
  name: string;
  ingredient: string;
  concentration: number;
  concentrationUnit?: string;
  volume?: number;
  unit?: string;
  form: 'drops' | 'syrup' | 'suppository';
  image: string;
  ageRestriction?: string;
  weightRange?: string;
  minAge?: number;
}

export const medicationsNigeria = {
  paracetamol: [
    {
      id: 'emzor_paracetamol_drops',
      name: 'Emzor Paracetamol Drops',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/nigeria/emzor_paracetamol_drops.png',
      ageRestriction: 'For infants 0-12 months'
    },
    {
      id: 'emzor_paracetamol_syrup',
      name: 'Emzor Paracetamol Syrup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/emzor_paracetamol_syrup.png'
    },
    {
      id: 'emcap_paracetamol',
      name: 'Emcap Paracetamol',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/emcap_paracetamol.png'
    },
    {
      id: 'panadol_children',
      name: 'Panadol Children',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/panadol_children.jpg'
    },
    {
      id: 'mb_paracetamol',
      name: 'M&B Paracetamol',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/mb_paracetamol.jpg'
    },
    {
      id: 'acepol_paracetamol',
      name: 'Acepol',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/acepol_paracetamol.png'
    }
  ],
  ibuprofen: [
    {
      id: 'emprofen',
      name: 'Emprofen',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/emprofen.png',
      ageRestriction: 'For children 6 months and above',
      minAge: 0.5
    },
    {
      id: 'mb_ibuprofen',
      name: 'M&B Ibuprofen',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/mb_ibuprofen.png',
      ageRestriction: 'For children 6 months and above',
      minAge: 0.5
    },
    {
      id: 'nurofen_children',
      name: 'Nurofen for Children',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/nurofen_children.jpeg',
      ageRestriction: 'For children 6 months to 9 years',
      minAge: 0.5
    },
    {
      id: 'calprofen',
      name: 'Calprofen',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nigeria/calprofen.jpg',
      ageRestriction: 'For children 6 months and above',
      minAge: 0.5
    }
  ],
  suppositories: {
    paracetamol: [
      {
        id: 'feverall_80mg',
        name: 'FeverAll Infants 80mg',
        ingredient: 'Paracetamol',
        concentration: 80,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/nigeria/feverall_80mg.jpg',
        ageRestriction: '6-11 months',
        weightRange: '6-11 months'
      },
      {
        id: 'feverall_120mg',
        name: 'FeverAll Children 120mg',
        ingredient: 'Paracetamol',
        concentration: 120,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/nigeria/feverall_120mg.jpeg',
        ageRestriction: '3-6 years',
        weightRange: '3-6 years'
      },
      {
        id: 'amidol_125mg',
        name: 'Amidol 125mg',
        ingredient: 'Paracetamol',
        concentration: 125,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/nigeria/amidol_suppository.png',
        ageRestriction: '1-3 years',
        weightRange: '10-15 kg'
      },
      {
        id: 'amidol_250mg',
        name: 'Amidol 250mg',
        ingredient: 'Paracetamol',
        concentration: 250,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/nigeria/amidol_suppository.png',
        ageRestriction: '4-12 years',
        weightRange: '16-40 kg'
      }
    ],
    diclofenac: [
      {
        id: 'voltaren_12_5mg',
        name: 'Voltaren 12.5mg',
        ingredient: 'Diclofenac',
        concentration: 12.5,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/nigeria/voltaren_12_5mg.jpg',
        ageRestriction: '1-12 years',
        weightRange: 'For children 1-12 years'
      },
      {
        id: 'voltaren_25mg',
        name: 'Voltaren 25mg',
        ingredient: 'Diclofenac',
        concentration: 25,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/nigeria/voltaren_25mg.webp',
        ageRestriction: '6+ years',
        weightRange: 'For children over 6 years'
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
