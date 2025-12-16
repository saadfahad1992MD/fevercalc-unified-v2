// Mexico Medications Database
// Extracted from fever-calc-mexico repository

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
  note?: string;
  packageConcentration?: string;
  weightRange?: string;
  ageRange?: string;
}

export const medicationsMexico = {
  paracetamol: [
    {
      id: 'tempra-jarabe',
      name: 'Tempra Jarabe Infantil',
      ingredient: 'Paracetamol',
      concentration: 160,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/mexico/tempra-jarabe.jpg',
      packageConcentration: '3.2g/100ml',
      ageRestriction: '2-11 años'
    },
    {
      id: 'tempra-gotas',
      name: 'Tempra Solución Pediátrica',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/mexico/tempra-gotas.jpg',
      ageRestriction: '0-36 meses'
    },
    {
      id: 'tylenol-infantil',
      name: 'Tylenol Suspensión Infantil',
      ingredient: 'Paracetamol',
      concentration: 160,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/mexico/tylenol-infantil.jpg',
      packageConcentration: '3.2g/100ml',
      ageRestriction: '2-12 años'
    },
    {
      id: 'tylenol-pediatrico',
      name: 'Tylenol Suspensión Pediátrica',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/mexico/tylenol-pediatrico.jpg',
      ageRestriction: '0-24 meses'
    },
    {
      id: 'paracetamol-jarabe-generico',
      name: 'Paracetamol Jarabe Infantil (Genérico)',
      ingredient: 'Paracetamol',
      concentration: 160,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/mexico/tempra-jarabe.jpg',
      packageConcentration: '3.2g/100ml',
      ageRestriction: '2-11 años',
      note: 'Similares, del Ahorro, Pharmalife, Benavides'
    },
    {
      id: 'paracetamol-gotas-generico',
      name: 'Paracetamol Solución Pediátrica (Genérico)',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/mexico/tempra-gotas.jpg',
      ageRestriction: '0-36 meses',
      note: 'Similares, del Ahorro, Pharmalife, Benavides'
    }
  ],
  ibuprofen: [
    {
      id: 'motrin-infantil',
      name: 'Motrin Suspensión Infantil',
      ingredient: 'Ibuprofeno',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/mexico/motrin-infantil.jpg',
      packageConcentration: '2g/100ml',
      ageRestriction: '2-12 años'
    },
    {
      id: 'motrin-pediatrico',
      name: 'Motrin Suspensión Pediátrica',
      ingredient: 'Ibuprofeno',
      concentration: 40,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/mexico/motrin-pediatrico.jpg',
      ageRestriction: '6-24 meses'
    },
    {
      id: 'temprafen-infantil',
      name: 'Tempra Fen Suspensión Infantil',
      ingredient: 'Ibuprofeno',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/mexico/motrin-infantil.jpg',
      packageConcentration: '2g/100ml',
      ageRestriction: '2-12 años'
    },
    {
      id: 'ibuprofeno-suspension-generico',
      name: 'Ibuprofeno Suspensión Infantil (Genérico)',
      ingredient: 'Ibuprofeno',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/mexico/motrin-infantil.jpg',
      packageConcentration: '2g/100ml',
      ageRestriction: '2-12 años',
      note: 'Similares, del Ahorro'
    },
    {
      id: 'ibuprofeno-gotas-generico',
      name: 'Ibuprofeno Suspensión Pediátrica (Genérico)',
      ingredient: 'Ibuprofeno',
      concentration: 40,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/mexico/motrin-pediatrico.jpg',
      ageRestriction: '6-24 meses',
      note: 'Similares, del Ahorro'
    }
  ],
  suppositories: {
    paracetamol: [
      {
        id: 'tempra-supp-80',
        name: 'Tempra Supositorio 80mg',
        ingredient: 'Paracetamol',
        concentration: 80,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/mexico/tempra-supp-100.jpg',
        weightRange: '5-9 kg',
        ageRange: '1-12 meses',
        ageRestriction: 'Para bebés'
      },
      {
        id: 'tempra-supp-150',
        name: 'Tempra Supositorio 150mg',
        ingredient: 'Paracetamol',
        concentration: 150,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/mexico/tempra-supp-150.jpg',
        weightRange: '9-15 kg',
        ageRange: '1-3 años',
        ageRestriction: 'Para niños pequeños'
      },
      {
        id: 'paracetamol-supp-300',
        name: 'Paracetamol Supositorio 300mg',
        ingredient: 'Paracetamol',
        concentration: 300,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/mexico/tempra-supp-300.jpg',
        weightRange: '16-30 kg',
        ageRange: '3-12 años',
        ageRestriction: 'Para niños mayores',
        note: 'Piremol, Marca del Ahorro, Similares'
      }
    ],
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
