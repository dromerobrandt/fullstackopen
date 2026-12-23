import axios from 'axios'

const baseUrl = 'https://studies.cs.helsinki.fi/restcountries/'
const api_key = import.meta.env.VITE_SOME_KEY

const getAll = () =>
  axios
    .get(`${baseUrl}/api/all`)
    .then(response => response.data)

const getWeather = (capital) =>
  axios.get('https://api.openweathermap.org/data/2.5/weather', {
    params: { q: capital, appid: api_key, units: 'metric' }
  })
  .then(response => ({
    temp: response.data.main.temp,
    icon: response.data.weather[0].icon,
    wind: response.data.wind.speed
  }))

export default { getAll, getWeather }