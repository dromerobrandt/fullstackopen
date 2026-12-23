import { useState } from 'react'
import countryService from './services/countries'
import InputField from './components/InputField'
import CountriesList from './components/CountriesList'
import CountryInformation from './components/CountryInformation'

const allCountries = countryService.getAll()

const findMatches = (query, countries) => {
  const q = query.toLowerCase()
  const substringMatches = countries.filter(country =>
    country.name.common.toLowerCase().includes(q)
  )
  const exactMatch = substringMatches.find(country =>
    country.name.common.toLowerCase() === q
  )
  return exactMatch ? [exactMatch] : substringMatches
}

const App = () => {
  const [query, setQuery] = useState('')
  const [countries, setCountries] = useState([])
  const [selected, setSelected] = useState(null)
  const [weather, setWeather] = useState(null)
  
  const showCountry = (country) => {
    setSelected(country)
    setWeather(null)
    if (country.capital)
      countryService
        .getWeather(country.capital[0])
        .then(weather => setWeather(weather))
  }

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    allCountries.then(countries => {
      const matches = findMatches(event.target.value, countries)
      setCountries(matches)
      if (matches.length === 1)
        showCountry(matches[0])
      else
        setSelected(null)
    })
  }

  return (
    <div>
      <InputField 
        text='find countries'
        name='country search'
        value={query}
        onChange={handleQueryChange}
      />
      {!selected
        ? <CountriesList countries={countries} selectCountry={showCountry}/>
        : <CountryInformation country={selected} weather={weather}/>
      }
    </div>
  )
}

export default App
