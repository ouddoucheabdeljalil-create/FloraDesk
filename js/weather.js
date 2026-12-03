import { meteoApi } from "./api.js";

const searchMeteo = document.getElementById('search-meteo')
const btnMeteo = document.getElementById('meteo-btn')
const cityMeteo = document.getElementById('city')
const degree = document.getElementById('degree')
const wind = document.getElementById('wind')
const Humidity = document.getElementById('Humidity')

function afficherMeteo(){
    btnMeteo.addEventListener('click', (e) => {
        meteoApi(searchMeteo.value)
        
    })
}