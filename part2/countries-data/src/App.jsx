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

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    allCountries.then(countries => {
      const matches = findMatches(event.target.value, countries)
      setCountries(matches)
      setSelected(matches.length === 1 ? matches[0] : null)
    })
  }

  const selectCountry = (country) => setSelected(country)

  return (
    <div>
      <InputField 
        text='find countries'
        name='country search'
        value={query}
        onChange={handleQueryChange}
      />
      {!selected
        ? <CountriesList countries={countries} selectCountry={selectCountry}/>
        : <CountryInformation country={selected}/>
      }
    </div>
  )
}

export default App
