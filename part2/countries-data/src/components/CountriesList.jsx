const CountriesList = ({ countries, selectCountry }) =>
  countries.length > 10
    ? <div>Too many matches, specify another filter</div>
    : countries.map(country => 
      <div key={country.cca3}>
        {country.name.common} <button onClick={() => selectCountry(country)}>show</button>
      </div>)

export default CountriesList