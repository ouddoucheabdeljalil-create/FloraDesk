import { meteoCity, meteoLitutude } from "./api.js";
import { getCityMeteo, getDataFromLocaStorage, getLatitudeMeteo } from "./storage.js";
const searchMeteo = document.getElementById('search-city')
const btnMeteo = document.getElementById('meteo-btn')


export function afficherMeteo() {
    btnMeteo.addEventListener('click', async(e) => {

        await meteoCity(searchMeteo.value)
        let city = getCityMeteo()

       await meteoLitutude(city.results[0].latitude, city.results[0].longitude)

        document.getElementById('city').textContent = city.results[0].name
        document.getElementById('degree').textContent = getLatitudeMeteo().current.temperature_2m
        document.getElementById('wind').textContent = getLatitudeMeteo().current.wind_speed_10m
        document.getElementById('Humidity').textContent = getLatitudeMeteo().current.precipitation


    })
}
export function keepAfficherMeteoAfterRefresh() {


    let cityMeteo  =  getCityMeteo()
    let dataMeteo =  getLatitudeMeteo()
    if (cityMeteo && dataMeteo) {

        document.getElementById('city').textContent = cityMeteo.results[0].name
        document.getElementById('degree').textContent = dataMeteo.current.temperature_2m
        document.getElementById('wind').textContent = dataMeteo.current.wind_speed_10m
        document.getElementById('Humidity').textContent = dataMeteo.current.precipitation
    }



}