import { Routes, Route, Navigate } from 'react-router-dom'
import { CountryPage } from './pages/CountryPage.jsx'

// Country configuration with routes, languages, and metadata
export const countries = {
  sa: {
    code: 'sa',
    name: 'Saudi Arabia',
    nameAr: 'المملكة العربية السعودية',
    flag: '🇸🇦',
    path: '/',
    languages: ['ar', 'en'],
    defaultLanguage: 'ar',
    currency: 'SAR',
    rtl: true
  },
  ph: {
    code: 'ph',
    name: 'Philippines',
    nameLocal: 'Pilipinas',
    flag: '🇵🇭',
    path: '/ph',
    languages: ['en', 'tl'],
    defaultLanguage: 'en',
    currency: 'PHP',
    rtl: false
  },
  id: {
    code: 'id',
    name: 'Indonesia',
    nameLocal: 'Indonesia',
    flag: '🇮🇩',
    path: '/id',
    languages: ['id', 'en'],
    defaultLanguage: 'id',
    currency: 'IDR',
    rtl: false
  },
  tr: {
    code: 'tr',
    name: 'Turkey',
    nameLocal: 'Türkiye',
    flag: '🇹🇷',
    path: '/tr',
    languages: ['tr'],
    defaultLanguage: 'tr',
    currency: 'TRY',
    rtl: false
  },
  mx: {
    code: 'mx',
    name: 'Mexico',
    nameLocal: 'México',
    flag: '🇲🇽',
    path: '/mx',
    languages: ['es'],
    defaultLanguage: 'es',
    currency: 'MXN',
    rtl: false
  },
  br: {
    code: 'br',
    name: 'Brazil',
    nameLocal: 'Brasil',
    flag: '🇧🇷',
    path: '/br',
    languages: ['pt'],
    defaultLanguage: 'pt',
    currency: 'BRL',
    rtl: false
  },
  ng: {
    code: 'ng',
    name: 'Nigeria',
    nameLocal: 'Nigeria',
    flag: '🇳🇬',
    path: '/ng',
    languages: ['en'],
    defaultLanguage: 'en',
    currency: 'NGN',
    rtl: false
  },
  in: {
    code: 'in',
    name: 'India',
    nameLocal: 'भारत',
    flag: '🇮🇳',
    path: '/in',
    languages: ['en', 'hi'],
    defaultLanguage: 'en',
    currency: 'INR',
    rtl: false
  },
  eg: {
    code: 'eg',
    name: 'Egypt',
    nameAr: 'مصر',
    flag: '🇪🇬',
    path: '/eg',
    languages: ['ar', 'en'],
    defaultLanguage: 'ar',
    currency: 'EGP',
    rtl: true
  }
}

export function AppRouter() {
  return (
    <Routes>
      {/* Saudi Arabia - Root */}
      <Route path="/" element={<CountryPage countryCode="sa" />} />
      
      {/* Philippines */}
      <Route path="/ph" element={<CountryPage countryCode="ph" />} />
      <Route path="/ph/*" element={<CountryPage countryCode="ph" />} />
      
      {/* Indonesia */}
      <Route path="/id" element={<CountryPage countryCode="id" />} />
      <Route path="/id/*" element={<CountryPage countryCode="id" />} />
      
      {/* Turkey */}
      <Route path="/tr" element={<CountryPage countryCode="tr" />} />
      <Route path="/tr/*" element={<CountryPage countryCode="tr" />} />
      
      {/* Mexico */}
      <Route path="/mx" element={<CountryPage countryCode="mx" />} />
      <Route path="/mx/*" element={<CountryPage countryCode="mx" />} />
      
      {/* Brazil */}
      <Route path="/br" element={<CountryPage countryCode="br" />} />
      <Route path="/br/*" element={<CountryPage countryCode="br" />} />
      
      {/* Nigeria */}
      <Route path="/ng" element={<CountryPage countryCode="ng" />} />
      <Route path="/ng/*" element={<CountryPage countryCode="ng" />} />
      
      {/* India */}
      <Route path="/in" element={<CountryPage countryCode="in" />} />
      <Route path="/in/*" element={<CountryPage countryCode="in" />} />
      
      {/* Egypt */}
      <Route path="/eg" element={<CountryPage countryCode="eg" />} />
      <Route path="/eg/*" element={<CountryPage countryCode="eg" />} />
      
      {/* Fallback - redirect to Saudi Arabia */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
