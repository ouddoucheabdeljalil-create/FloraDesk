import { meteoCity } from "./api.js";
import { getCityMeteo } from "./storage.js";
const searchMeteo = document.getElementById('search-city')
const btnMeteo = document.getElementById('meteo-btn')
const cityMeteo = document.getElementById('city')
const degree = document.getElementById('degree')
const wind = document.getElementById('wind')
const Humidity = document.getElementById('Humidity')

export function afficherMeteo() {
    btnMeteo.addEventListener('click', (e) => {
        console.log(city, 'dd')
        meteoCity(searchMeteo.value)



        let city = getCityMeteo()
        console.log()

        cityMeteo.textContent = city.results[0].name
        degree.textContent = city.results[0].elevation



    })
}