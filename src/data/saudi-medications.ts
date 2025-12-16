// Saudi Arabia Medications Database
// Extracted from fever-calc-nov repository

export interface Medication {
  id: string;
  name: string;
  ingredient: string;
  genericName?: string;
  concentration: number;
  concentrationUnit?: string;
  volume?: number;
  unit?: string;
  form: 'drops' | 'syrup' | 'suppository';
  image: string;
  ageRestriction?: string;
  weightRange?: string;
  minAge?: number;
  maxAge?: number;
}

export const medicationsSaudi = {
  paracetamol: [
    {
      id: 'adol_drops',
      name: 'أدول قطرات',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/adol_drops.webp',
      ageRestriction: 'عمر سنتين و أقل',
      maxAge: 2
    },
    {
      id: 'adol_syrup',
      name: 'أدول شراب',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/adol_syrup.webp'
    },
    {
      id: 'fevadol',
      name: 'فيفادول',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 160,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/fevadol.jpg'
    },
    {
      id: 'panadol-mother-child',
      name: 'بانادول',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/panadol_baby_infant.jpeg'
    },
    {
      id: 'panadol-baby',
      name: 'بانادول',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/panadol_baby_suspension.webp'
    },
    {
      id: 'defadol',
      name: 'ديفادول',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 160,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/defadol.jpg'
    },
    {
      id: 'panadol-children',
      name: 'بانادول',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 240,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/panadol_children_5_12.webp',
      ageRestriction: 'مناسب من عمر 5 سنوات',
      minAge: 5
    }
  ],
  ibuprofen: [
    {
      id: 'nurofen',
      name: 'نيوروفين',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/nurofen.webp',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    },
    {
      id: 'brufen',
      name: 'بروف',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/brufen.webp',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    },
    {
      id: 'profinal',
      name: 'بروفينال',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/profinal.webp',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    },
    {
      id: 'brufen2',
      name: 'بروفين',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/brufen2.webp',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    },
    {
      id: 'sapofen',
      name: 'سابوفين',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/sapofen.webp',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    }
  ],
  suppositories: {
    paracetamol: [
      {
        id: 'fevadol_100_supp',
        name: 'فيفادول 100',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 100,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/fevadol_100.webp',
        weightRange: '6-12.9 كيلوغرام'
      },
      {
        id: 'tylenol_100_supp',
        name: 'تايلينول 100',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 100,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/tylenol_100.jpg',
        weightRange: '6-12.9 كيلوغرام'
      },
      {
        id: 'adol_125_supp',
        name: 'أدول 125',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 125,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/adol_125.jpg',
        weightRange: '8-12.9 كيلوغرام'
      },
      {
        id: 'fevadol_200_supp',
        name: 'فيفادول 200',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 200,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/fevadol_200.jpg',
        weightRange: '13-20 كيلوغرام'
      },
      {
        id: 'tylenol_200_supp',
        name: 'تايلينول 200',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 200,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/tylenol_200.webp',
        weightRange: '13-20 كيلوغرام'
      },
      {
        id: 'adol_250_supp',
        name: 'أدول 250',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 250,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/adol_250.webp',
        weightRange: '15-22 كيلوغرام'
      },
      {
        id: 'fevadol_350_supp',
        name: 'فيفادول 350',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 350,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/fevadol_350.jpg',
        weightRange: '20-32 كيلوغرام'
      },
      {
        id: 'tylenol_350_supp',
        name: 'تايلينول 350',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 350,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/tylenol_350.jpg',
        weightRange: '20-32 كيلوغرام'
      }
    ],
    ibuprofen: [
      {
        id: 'rofenac_12_5_supp',
        name: 'روفيناك 12.5',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 12.5,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/rofenac_12_5.png',
        weightRange: '8-11 كيلوغرام'
      },
      {
        id: 'voltaren_12_5_supp',
        name: 'فولتارين 12.5',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 12.5,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/voltaren_12_5.jpg',
        weightRange: '8-11 كيلوغرام'
      },
      {
        id: 'rofenac_25_supp',
        name: 'روفيناك 25',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 25,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/rofenac_25.webp',
        weightRange: '12-25 كيلوغرام'
      },
      {
        id: 'voltaren_25_supp',
        name: 'فولتارين 25',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 25,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/suppositories/voltaren_25.webp',
        weightRange: '12-25 كيلوغرام'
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
