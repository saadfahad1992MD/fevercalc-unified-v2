// Indonesia Medications Database
// Extracted from fever-calc-indonesia repository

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
  minAge?: number;
}

export const medicationsIndonesia = {
  paracetamol: [
    {
      id: 'tempra_drops',
      name: 'Tempra Drops',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/indonesia/tempra_drops.jpg',
      ageRestriction: 'For infants 0-12 months',
      minAge: 0
    },
    {
      id: 'sanmol_120',
      name: 'Sanmol Sirup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/sanmol_sirup.jpg'
    },
    {
      id: 'panadol_120',
      name: 'Panadol Anak Sirup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/panadol_anak.jpg'
    },
    {
      id: 'tempra_120',
      name: 'Tempra Sirup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/tempra_forte.png'
    },
    {
      id: 'biogesic_120',
      name: 'Biogesic Anak',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/biogesic_anak.png'
    },
    {
      id: 'termorex_120',
      name: 'Termorex Sirup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/termorex_sirup.jpg'
    }
  ],
  ibuprofen: [
    {
      id: 'proris_100',
      name: 'Proris Suspensi',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/proris_suspensi.jpg',
      ageRestriction: 'For children 6 months and above',
      minAge: 0.5
    },
    {
      id: 'proris_forte_200',
      name: 'Proris Forte',
      ingredient: 'Ibuprofen',
      concentration: 200,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/proris_forte.jpg',
      ageRestriction: 'For older children'
    },
    {
      id: 'hufagripp_100',
      name: 'Hufagripp TMP',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/indonesia/hufagripp_tmp.jpg',
      ageRestriction: 'For children 6 months and above',
      minAge: 0.5
    }
  ],
  suppositories: {
    paracetamol: [],
    diclofenac: []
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
