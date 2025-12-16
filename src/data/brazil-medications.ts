// Brazil Medications Database
// Extracted from fever-calc-brasil repository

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
  minAgeMonths?: number;
}

export const medicationsBrazil = {
  paracetamol: [
    {
      id: 'tylenol_bebe_drops',
      name: 'Tylenol Bebê Gotas',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/brasil/tylenol_bebe.jpg',
      ageRestriction: 'Para bebês 0-2 anos'
    },
    {
      id: 'tylenol_crianca',
      name: 'Tylenol Criança',
      ingredient: 'Paracetamol',
      concentration: 32,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/brasil/tylenol_crianca.jpg'
    },
    {
      id: 'paracetamol_ems_bebe',
      name: 'Paracetamol EMS Bebê',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/brasil/paracetamol_ems_bebe.jpg',
      ageRestriction: 'Para bebês 0-2 anos'
    },
    {
      id: 'paracetamol_ems',
      name: 'Paracetamol EMS Gotas',
      ingredient: 'Paracetamol',
      concentration: 200,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/brasil/paracetamol_ems.jpg'
    },
    {
      id: 'paracetamol_vitamedic_bebe',
      name: 'Paracetamol Vitamedic Bebê',
      ingredient: 'Paracetamol',
      concentration: 100,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/brasil/paracetamol_vitamedic_bebe.webp',
      ageRestriction: 'Para bebês 0-2 anos'
    },
    {
      id: 'paracetamol_vitamedic',
      name: 'Paracetamol Vitamedic Gotas',
      ingredient: 'Paracetamol',
      concentration: 140,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/brasil/paracetamol_vitamedic.jpg'
    },
    {
      id: 'paracetamol_ache',
      name: 'Paracetamol Aché',
      ingredient: 'Paracetamol',
      concentration: 200,
      concentrationUnit: 'mg/1ml',
      volume: 1,
      unit: 'ml',
      form: 'drops' as const,
      image: '/medications/brasil/paracetamol_ache.jpg'
    }
  ],
  ibuprofen: [
    {
      id: 'alivium',
      name: 'Alivium',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/brasil/alivium.jpg',
      ageRestriction: 'Idade acima de 6 meses',
      minAgeMonths: 6
    },
    {
      id: 'ibuprofeno_cimed',
      name: 'Ibuprofeno Cimed',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/brasil/ibuprofeno_cimed.jpg',
      ageRestriction: 'Idade acima de 6 meses',
      minAgeMonths: 6
    },
    {
      id: 'ibuprofeno_medley',
      name: 'Ibuprofeno Medley',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/brasil/ibuprofeno_medley.jpg',
      ageRestriction: 'Idade acima de 6 meses',
      minAgeMonths: 6
    },
    {
      id: 'ibuprofeno_geolab',
      name: 'Ibuprofeno Geolab',
      ingredient: 'Ibuprofen',
      concentration: 100,
      concentrationUnit: 'mg/5ml',
      volume: 5,
      unit: 'ml',
      form: 'syrup' as const,
      image: '/medications/brasil/ibuprofeno_geolab.jpg',
      ageRestriction: 'Idade acima de 6 meses',
      minAgeMonths: 6
    }
  ],
  suppositories: {
    paracetamol: [
      {
        id: 'paracetamol_supp_125',
        name: 'Paracetamol 125mg',
        ingredient: 'Paracetamol',
        concentration: 125,
        unit: 'mg',
        volume: 1,
        form: 'suppository' as const,
        image: '/medications/brasil/paracetamol_supp_125.jpg'
      },
      {
        id: 'paracetamol_supp_250',
        name: 'Paracetamol 250mg',
        ingredient: 'Paracetamol',
        concentration: 250,
        unit: 'mg',
        volume: 1,
        form: 'suppository' as const,
        image: '/medications/brasil/paracetamol_supp_250.jpg'
      },
      {
        id: 'paracetamol_supp_350',
        name: 'Paracetamol 350mg',
        ingredient: 'Paracetamol',
        concentration: 350,
        unit: 'mg',
        volume: 1,
        form: 'suppository' as const,
        image: '/medications/brasil/paracetamol_supp_350.jpg'
      }
    ],
    dipirona: [
      {
        id: 'novalgina_supp_300',
        name: 'Novalgina Supositório 300mg',
        ingredient: 'Dipirona',
        concentration: 300,
        unit: 'mg',
        volume: 1,
        form: 'suppository' as const,
        image: '/medications/brasil/novalgina_supp_300.jpg',
        ageRestriction: 'Para crianças acima de 1 ano',
        minAgeMonths: 12
      },
      {
        id: 'novalgina_supp_500',
        name: 'Novalgina Supositório 500mg',
        ingredient: 'Dipirona',
        concentration: 500,
        unit: 'mg',
        volume: 1,
        form: 'suppository' as const,
        image: '/medications/brasil/novalgina_supp_500.jpg',
        ageRestriction: 'Para crianças acima de 1 ano',
        minAgeMonths: 12
      }
    ],
    diclofenac: [
      {
        id: 'voltaren_supp_12_5',
        name: 'Voltaren 12.5mg',
        ingredient: 'Diclofenac',
        concentration: 12.5,
        unit: 'mg',
        volume: 1,
        form: 'suppository' as const,
        image: '/medications/brasil/voltaren_12_5.jpg',
        ageRestriction: 'Para crianças acima de 1 ano',
        minAgeMonths: 12
      },
      {
        id: 'voltaren_supp_25',
        name: 'Voltaren 25mg',
        ingredient: 'Diclofenac',
        concentration: 25,
        unit: 'mg',
        volume: 1,
        form: 'suppository' as const,
        image: '/medications/brasil/voltaren_25.jpg',
        ageRestriction: 'Para crianças acima de 1 ano',
        minAgeMonths: 12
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
