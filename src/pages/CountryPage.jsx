import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import App from '../App.jsx'
import AppEnglish from '../AppEnglish.jsx'
import { countries } from '../AppRouter.jsx'

export function CountryPage({ countryCode }) {
  const navigate = useNavigate()
  const country = countries[countryCode]
  
  // Initialize language from localStorage or use country default
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem(`fevercalc_lang_${countryCode}`)
    return saved || country?.defaultLanguage || 'en'
  })

  // Set document direction and language
  useEffect(() => {
    const isRTL = language === 'ar'
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    document.documentElement.lang = language
    
    // Update page title based on country
    const titles = {
      sa: 'حاسبة جرعات الحرارة للأطفال | السعودية',
      ph: 'Pediatric Fever Calculator | Philippines',
      id: 'Kalkulator Dosis Demam Anak | Indonesia',
      tr: 'Çocuk Ateş Doz Hesaplayıcı | Türkiye',
      mx: 'Calculadora de Dosis para Fiebre | México',
      br: 'Calculadora de Dose para Febre | Brasil',
      ng: 'Pediatric Fever Calculator | Nigeria',
      in: 'Pediatric Fever Calculator | India',
      eg: 'حاسبة جرعات الحرارة للأطفال | مصر'
    }
    document.title = titles[countryCode] || 'Fever Calculator'
  }, [language, countryCode])

  const handleChangeLanguage = () => {
    // Toggle between available languages for this country
    const availableLangs = country?.languages || ['en']
    const currentIndex = availableLangs.indexOf(language)
    const nextIndex = (currentIndex + 1) % availableLangs.length
    const newLang = availableLangs[nextIndex]
    
    setLanguage(newLang)
    localStorage.setItem(`fevercalc_lang_${countryCode}`, newLang)
  }

  const handleCountryChange = (newCountryCode) => {
    const newCountry = countries[newCountryCode]
    if (newCountry) {
      navigate(newCountry.path)
    }
  }

  // Map country code to the format expected by App components
  const countryMapping = {
    sa: 'SA',
    ph: 'PH',
    id: 'ID',
    tr: 'TR',
    mx: 'MX',
    br: 'BR',
    ng: 'NG',
    in: 'IN',
    eg: 'EG'
  }

  const mappedCountry = countryMapping[countryCode] || 'SA'

  // Render appropriate app version based on language
  if (language === 'ar') {
    return (
      <App 
        onChangeLanguage={handleChangeLanguage} 
        country={mappedCountry}
        language={language}
        countryConfig={country}
        onCountryChange={handleCountryChange}
      />
    )
  } else {
    return (
      <AppEnglish 
        onChangeLanguage={handleChangeLanguage} 
        country={mappedCountry}
        language={language}
        countryConfig={country}
        onCountryChange={handleCountryChange}
      />
    )
  }
}

export default CountryPage
