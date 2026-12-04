import { meteoCity, meteoLitutude } from "./api.js";
import { getCityMeteo, getDataFromLocaStorage, getLatitudeMeteo } from "./storage.js";
const searchMeteo = document.getElementById('search-city')
const btnMeteo = document.getElementById('meteo-btn')


export function afficherMeteo() {
    btnMeteo.addEventListener('click', (e) => {

        meteoCity(searchMeteo.value)
        let city = getCityMeteo()
       
        meteoLitutude(city.results[0].latitude, city.results[0].longitude)
       
        document.getElementById('city').textContent = city.results[0].name
        document.getElementById('degree').textContent = getLatitudeMeteo().current.temperature_2m
        document.getElementById('wind').textContent = getLatitudeMeteo().current.wind_speed_10m
        document.getElementById('Humidity').textContent = getLatitudeMeteo().current.precipitation


    })
}