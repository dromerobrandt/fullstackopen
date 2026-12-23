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

  const handleQueryChange = (event) => {
    setQuery(event.target.value)
    allCountries.then(countries =>
      setCountries(findMatches(event.target.value, countries))
    )
  }

  return (
    <div>
      <InputField 
        text='find countries'
        name='country search'
        value={query}
        onChange={handleQueryChange}
      />
      {countries.length !== 1
        ? <CountriesList countries={countries}/>
        : <CountryInformation country={countries[0]}/>
      }
    </div>
  )
}

export default App
