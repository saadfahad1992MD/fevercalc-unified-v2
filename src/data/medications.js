// Unified Medications Database for all 9 countries
// This file re-exports all country-specific medication data

// Import medication images from assets
import adolSyrupImg from '../assets/medications/adol_syrup.webp'
import adolDropsImg from '../assets/medications/adol_drops_new_updated.webp'
import fevadolImg from '../assets/medications/fevadol_new.jpg'
import panadolImg from '../assets/medications/panadol_children_5_12.webp'
import panadolMotherChildImg from '../assets/medications/panadol_baby_infant.jpeg'
import panadolBabySuspensionImg from '../assets/medications/panadol_baby_suspension.webp'
import defadolImg from '../assets/medications/defadol.jpg'
import nurofenImg from '../assets/medications/nurofen.webp'
import brufenImg from '../assets/medications/brufen.webp'
import profinalImg from '../assets/medications/profinal.webp'
import brufen2Img from '../assets/medications/brufen2.webp'
import sapofenImg from '../assets/medications/sapofen.webp'

// Import suppository images
import fevadol100SuppImg from '../assets/suppositories/fevadol_100.webp'
import fevadol200SuppImg from '../assets/suppositories/fevadol_200.jpg'
import fevadol350SuppImg from '../assets/suppositories/fevadol_350.jpg'
import adol125SuppImg from '../assets/suppositories/adol_125.jpg'
import adol250SuppImg from '../assets/suppositories/adol_250.webp'
import tylenol100SuppImg from '../assets/suppositories/tylenol_100.jpg'
import tylenol200SuppImg from '../assets/suppositories/tylenol_200.webp'
import tylenol350SuppImg from '../assets/suppositories/tylenol_350.jpg'
import rofenac12_5SuppImg from '../assets/suppositories/rofenac_12_5.png'
import rofenac25SuppImg from '../assets/suppositories/rofenac_25.webp'
import voltaren12_5SuppImg from '../assets/suppositories/voltaren_12_5.jpg'
import voltaren25SuppImg from '../assets/suppositories/voltaren_25.webp'

// Saudi Arabia medications (default)
export const medicationsSaudi = {
  paracetamol: [
    {
      id: 'adol_drops',
      name: 'أدول قطرات',
      nameEn: 'Adol Drops',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 100,
      volume: 1,
      form: 'قطرات',
      formEn: 'drops',
      image: adolDropsImg,
      ageRestriction: 'عمر سنتين و أقل',
      ageRestrictionEn: 'For children 2 years and under'
    },
    {
      id: 'adol_syrup',
      name: 'أدول شراب',
      nameEn: 'Adol Syrup',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 120,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: adolSyrupImg,
      ageRestriction: ''
    },
    {
      id: 'fevadol',
      name: 'فيفادول',
      nameEn: 'Fevadol',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 160,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: fevadolImg,
      ageRestriction: ''
    },
    {
      id: 'panadol-mother-child',
      name: 'بانادول',
      nameEn: 'Panadol',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 120,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: panadolMotherChildImg,
      ageRestriction: ''
    },
    {
      id: 'panadol-baby',
      name: 'بانادول',
      nameEn: 'Panadol Baby',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 120,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: panadolBabySuspensionImg,
      ageRestriction: ''
    },
    {
      id: 'defadol',
      name: 'ديفادول',
      nameEn: 'Defadol',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 160,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: defadolImg,
      ageRestriction: ''
    },
    {
      id: 'panadol-children',
      name: 'بانادول',
      nameEn: 'Panadol Children',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 240,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: panadolImg,
      ageRestriction: 'مناسب من عمر 5 سنوات',
      ageRestrictionEn: 'Suitable for ages 5 and up'
    }
  ],
  ibuprofen: [
    {
      id: 'nurofen',
      name: 'نيوروفين',
      nameEn: 'Nurofen',
      ingredient: 'آيبوبروفين',
      ingredientEn: 'Ibuprofen',
      concentration: 100,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: nurofenImg,
      ageRestriction: 'العمر أكبر من 6 أشهر',
      ageRestrictionEn: 'For children over 6 months'
    },
    {
      id: 'brufen',
      name: 'بروف',
      nameEn: 'Brufen',
      ingredient: 'آيبوبروفين',
      ingredientEn: 'Ibuprofen',
      concentration: 100,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: brufenImg,
      ageRestriction: 'العمر أكبر من 6 أشهر',
      ageRestrictionEn: 'For children over 6 months'
    },
    {
      id: 'profinal',
      name: 'بروفينال',
      nameEn: 'Profinal',
      ingredient: 'آيبوبروفين',
      ingredientEn: 'Ibuprofen',
      concentration: 100,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: profinalImg,
      ageRestriction: 'العمر أكبر من 6 أشهر',
      ageRestrictionEn: 'For children over 6 months'
    },
    {
      id: 'brufen2',
      name: 'بروفين',
      nameEn: 'Brufen',
      ingredient: 'آيبوبروفين',
      ingredientEn: 'Ibuprofen',
      concentration: 100,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: brufen2Img,
      ageRestriction: 'العمر أكبر من 6 أشهر',
      ageRestrictionEn: 'For children over 6 months'
    },
    {
      id: 'sapofen',
      name: 'سابوفين',
      nameEn: 'Sapofen',
      ingredient: 'آيبوبروفين',
      ingredientEn: 'Ibuprofen',
      concentration: 100,
      volume: 5,
      form: 'شراب',
      formEn: 'syrup',
      image: sapofenImg,
      ageRestriction: 'العمر أكبر من 6 أشهر',
      ageRestrictionEn: 'For children over 6 months'
    }
  ]
}

export const suppositoriesSaudi = {
  paracetamol: [
    {
      id: 'fevadol_100_supp',
      name: 'فيفادول 100',
      nameEn: 'Fevadol 100',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 100,
      form: 'تحميلة',
      formEn: 'suppository',
      image: fevadol100SuppImg,
      ageRestriction: '6-12.9',
      weightRange: '6-12.9 كيلوغرام',
      weightRangeEn: '6-12.9 kg'
    },
    {
      id: 'tylenol_100_supp',
      name: 'تايلينول 100',
      nameEn: 'Tylenol 100',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 100,
      form: 'تحميلة',
      formEn: 'suppository',
      image: tylenol100SuppImg,
      ageRestriction: '6-12.9',
      weightRange: '6-12.9 كيلوغرام',
      weightRangeEn: '6-12.9 kg'
    },
    {
      id: 'adol_125_supp',
      name: 'أدول 125',
      nameEn: 'Adol 125',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 125,
      form: 'تحميلة',
      formEn: 'suppository',
      image: adol125SuppImg,
      ageRestriction: '8-12.9',
      weightRange: '8-12.9 كيلوغرام',
      weightRangeEn: '8-12.9 kg'
    },
    {
      id: 'fevadol_200_supp',
      name: 'فيفادول 200',
      nameEn: 'Fevadol 200',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 200,
      form: 'تحميلة',
      formEn: 'suppository',
      image: fevadol200SuppImg,
      ageRestriction: '13-20',
      weightRange: '13-20 كيلوغرام',
      weightRangeEn: '13-20 kg'
    },
    {
      id: 'tylenol_200_supp',
      name: 'تايلينول 200',
      nameEn: 'Tylenol 200',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 200,
      form: 'تحميلة',
      formEn: 'suppository',
      image: tylenol200SuppImg,
      ageRestriction: '13-20',
      weightRange: '13-20 كيلوغرام',
      weightRangeEn: '13-20 kg'
    },
    {
      id: 'adol_250_supp',
      name: 'أدول 250',
      nameEn: 'Adol 250',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 250,
      form: 'تحميلة',
      formEn: 'suppository',
      image: adol250SuppImg,
      ageRestriction: '15-22',
      weightRange: '15-22 كيلوغرام',
      weightRangeEn: '15-22 kg'
    },
    {
      id: 'fevadol_350_supp',
      name: 'فيفادول 350',
      nameEn: 'Fevadol 350',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 350,
      form: 'تحميلة',
      formEn: 'suppository',
      image: fevadol350SuppImg,
      ageRestriction: '23-35',
      weightRange: '23-35 كيلوغرام',
      weightRangeEn: '23-35 kg'
    },
    {
      id: 'tylenol_350_supp',
      name: 'تايلينول 350',
      nameEn: 'Tylenol 350',
      ingredient: 'باراسيتامول',
      ingredientEn: 'Paracetamol',
      concentration: 350,
      form: 'تحميلة',
      formEn: 'suppository',
      image: tylenol350SuppImg,
      ageRestriction: '23-35',
      weightRange: '23-35 كيلوغرام',
      weightRangeEn: '23-35 kg'
    }
  ],
  diclofenac: [
    {
      id: 'rofenac_12_5_supp',
      name: 'روفيناك 12.5',
      nameEn: 'Rofenac 12.5',
      ingredient: 'ديكلوفيناك',
      ingredientEn: 'Diclofenac',
      concentration: 12.5,
      form: 'تحميلة',
      formEn: 'suppository',
      image: rofenac12_5SuppImg,
      ageRestriction: '8-16',
      weightRange: '8-16 كيلوغرام',
      weightRangeEn: '8-16 kg'
    },
    {
      id: 'voltaren_12_5_supp',
      name: 'فولتارين 12.5',
      nameEn: 'Voltaren 12.5',
      ingredient: 'ديكلوفيناك',
      ingredientEn: 'Diclofenac',
      concentration: 12.5,
      form: 'تحميلة',
      formEn: 'suppository',
      image: voltaren12_5SuppImg,
      ageRestriction: '8-16',
      weightRange: '8-16 كيلوغرام',
      weightRangeEn: '8-16 kg'
    },
    {
      id: 'rofenac_25_supp',
      name: 'روفيناك 25',
      nameEn: 'Rofenac 25',
      ingredient: 'ديكلوفيناك',
      ingredientEn: 'Diclofenac',
      concentration: 25,
      form: 'تحميلة',
      formEn: 'suppository',
      image: rofenac25SuppImg,
      ageRestriction: '17-25',
      weightRange: '17-25 كيلوغرام',
      weightRangeEn: '17-25 kg'
    },
    {
      id: 'voltaren_25_supp',
      name: 'فولتارين 25',
      nameEn: 'Voltaren 25',
      ingredient: 'ديكلوفيناك',
      ingredientEn: 'Diclofenac',
      concentration: 25,
      form: 'تحميلة',
      formEn: 'suppository',
      image: voltaren25SuppImg,
      ageRestriction: '17-25',
      weightRange: '17-25 كيلوغرام',
      weightRangeEn: '17-25 kg'
    }
  ]
}

// Function to get medications for a specific country
export function getMedicationsForCountry(countryCode) {
  switch (countryCode) {
    case 'sa':
      return { medications: medicationsSaudi, suppositories: suppositoriesSaudi }
    case 'eg':
      return { medications: medicationsSaudi, suppositories: suppositoriesSaudi } // Egypt uses similar medications
    case 'ph':
    case 'id':
    case 'tr':
    case 'mx':
    case 'br':
    case 'ng':
    case 'in':
    default:
      return { medications: medicationsSaudi, suppositories: suppositoriesSaudi }
  }
}

export default {
  medicationsSaudi,
  suppositoriesSaudi,
  getMedicationsForCountry
}
