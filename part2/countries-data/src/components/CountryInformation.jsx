const CountryInformation = ({ country, weather }) =>
  <div>
    <h1>{country.name.common}</h1>
    <div>Capital {country.capital}</div>
    <div>Area {country.area}</div>
    {country.languages &&
      <div>
        <h2>Languages</h2>
        <ul>
          {Object.values(country.languages).map(language =>
            <li key={language}>{language}</li>
          )}
        </ul>
      </div>
    }
    <img src={country.flags.svg} alt={country.flags.alt} width='200'/>
    {country.capital &&
      <div>
        <h2>Weather in {country.capital}</h2>
        {weather
          ? <div>
              <div>Temerature {weather.temp} Celsius</div>
              <img src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`} alt='weather icon'/>
              <div>Wind {weather.wind} m/s</div>
            </div>
          : <div>loading weather...</div>
        }
      </div>
    }
  </div>

export default CountryInformation