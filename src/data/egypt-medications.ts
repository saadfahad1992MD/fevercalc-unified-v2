// Egypt Medications Database
// Extracted from fever-calculator-egypt repository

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
}

export const medicationsEgypt = {
  paracetamol: [
    {
      id: 'cetal_drops',
      name: 'سيتال نقط',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/egypt/cetal_drops_new.jpg',
      ageRestriction: 'عمر سنتين و أقل',
      maxAge: 2
    },
    {
      id: 'cetal_syrup',
      name: 'سيتال شراب',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 250,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/cetal_syrup_combined.webp'
    },
    {
      id: 'abimol_syrup',
      name: 'أبيمول شراب',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 150,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/abimol_syrup.webp'
    },
    {
      id: 'paramol_syrup',
      name: 'بارامول شراب',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/paramol_syrup.jpg'
    },
    {
      id: 'peral_syrup',
      name: 'بيرال شراب',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/peral_syrup.webp'
    },
    {
      id: 'tempra_drops',
      name: 'تمبرا نقط',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/egypt/tempra_drops.png',
      ageRestriction: 'عمر سنتين و أقل',
      maxAge: 2
    },
    {
      id: 'tempra_syrup',
      name: 'تمبرا شراب',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 160,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/tempra_syrup.webp'
    },
    {
      id: 'panadol-baby-egypt',
      name: 'بانادول',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/panadol_baby_suspension.webp'
    },
    {
      id: 'panadol-pink-egypt',
      name: 'بانادول',
      ingredient: 'باراسيتامول',
      genericName: 'Paracetamol',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/panadol_pink.webp'
    }
  ],
  ibuprofen: [
    {
      id: 'brufen_egypt',
      name: 'بروفين',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/brufen_new.jpg',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    },
    {
      id: 'profinal_egypt',
      name: 'بروفينال',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/profinal_syrup.jpg',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    },
    {
      id: 'nurofen_egypt',
      name: 'نيوروفين',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/nurofen_syrup.jpg',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    },
    {
      id: 'ibuflam_egypt',
      name: 'ايبوفلام',
      ingredient: 'آيبوبروفين',
      genericName: 'Ibuprofen',
      concentration: 120,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/egypt/ibuflam_syrup.jpg',
      ageRestriction: 'العمر أكبر من 6 أشهر',
      minAge: 0.5
    }
  ],
  suppositories: {
    paracetamol: [
      {
        id: 'cetal_120_supp',
        name: 'سيتال 120',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 120,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/egypt/cetal_120_supp.webp',
        weightRange: '8-12.9 كيلوغرام'
      },
      {
        id: 'abimol_300_supp',
        name: 'أبيمول 300',
        ingredient: 'باراسيتامول',
        genericName: 'Paracetamol',
        concentration: 300,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/egypt/abimol_300_supp.webp',
        weightRange: '19-30 كيلوغرام'
      }
    ],
    diclofenac: [
      {
        id: 'epifenac_12_5_supp_egypt',
        name: 'إبيفيناك 12.5',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 12.5,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/egypt/epifenac_12_5_supp.png',
        weightRange: '8-16 كيلوغرام'
      },
      {
        id: 'dolphin_12_5_supp_egypt',
        name: 'دولفين 12.5',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 12.5,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/egypt/dolphin_12_5_supp.webp',
        weightRange: '8-16 كيلوغرام'
      },
      {
        id: 'epifenac_25_supp_egypt',
        name: 'إبيفيناك 25',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 25,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/egypt/epifenac_25_supp.png',
        weightRange: '17-25 كيلوغرام'
      },
      {
        id: 'dolphin_25_supp_egypt',
        name: 'دولفين 25',
        ingredient: 'ديكلوفيناك',
        genericName: 'Diclofenac',
        concentration: 25,
        unit: 'mg',
        form: 'suppository' as const,
        image: '/medications/egypt/dolphin_25_supp.jpg',
        weightRange: '17-25 كيلوغرام'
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
