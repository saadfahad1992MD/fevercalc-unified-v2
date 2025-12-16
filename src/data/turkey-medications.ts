// Turkey Medications Database
// Extracted from fever-calc-turkey repository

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

export const medicationsTurkey = {
  paracetamol: [
    {
      id: 'parol_drops',
      name: 'Parol Damla',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/turkey/parol-drops.jpg',
      ageRestriction: '0-12 ay için',
      minAge: 0
    },
    {
      id: 'calpol_drops',
      name: 'Calpol Damla',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/turkey/calpol-drops.jpg',
      ageRestriction: '0-12 ay için',
      minAge: 0
    },
    {
      id: 'parol_syrup',
      name: 'Parol Şurup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/parol-syrup.jpg'
    },
    {
      id: 'calpol_syrup',
      name: 'Calpol Şurup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/calpol-syrup.jpg'
    },
    {
      id: 'gripin_bebe',
      name: 'Gripin Bebe Şurup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/gripin-bebe-syrup.jpg'
    },
    {
      id: 'minoset',
      name: 'Minoset Şurup',
      ingredient: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/minoset-syrup.jpg'
    }
  ],
  ibuprofen: [
    {
      id: 'dolven',
      name: 'Dolven Şurup',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/dolven-syrup.jpg',
      ageRestriction: '6 ay ve üzeri',
      minAge: 0.5
    },
    {
      id: 'pedifen',
      name: 'Pedifen Şurup',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/pedifen-syrup.jpg',
      ageRestriction: '6 ay ve üzeri',
      minAge: 0.5
    },
    {
      id: 'kidyfen',
      name: 'Kidyfen Şurup',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/kidyfen-syrup.jpg',
      ageRestriction: '6 ay ve üzeri',
      minAge: 0.5
    },
    {
      id: 'apranax',
      name: 'Apranax Şurup',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/apranax-syrup.jpg',
      ageRestriction: '6 ay ve üzeri',
      minAge: 0.5
    },
    {
      id: 'nurofen',
      name: 'Nurofen Şurup',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/turkey/nurofen-syrup.jpg',
      ageRestriction: '6 ay ve üzeri',
      minAge: 0.5
    }
  ],
  suppositories: {
    paracetamol: [],
    ibuprofen: []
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
