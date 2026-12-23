const CountriesList = ({ countries }) =>
  countries.length > 10
    ? <div>Too many matches, specify another filter</div>
    : countries.map(country => <div key={country.cca3}>{country.name.common}</div>)

export default CountriesList