import { setDataLocaStorage, setCityMeteo , setLatitudeMeteo} from "./storage.js";
export async function fetchData() {
    try {
        let response = await fetch('./data/plants.json')
        if (!response.ok) throw new Error(response.status);
        const data = await response.json()

        if (localStorage.getItem('plants') === null) {

            setDataLocaStorage(data)
        } else { return }
    }
    catch (error) {
        console.log('erora')
        console.error('fetch data :', error)
    }
}
export async function meteoCity(city) {

    try {

        let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`)
        if (!response.ok) throw new Error(response.status)
        let data = await response.json()
    console.log(city)
        if(city.trim() === '' || city === undefined ){
            return
        }else{
              setCityMeteo(data)
        }
      
    }
    catch (error) {
        console.error('fetch Api météo de city : ', error)
    }
}
export async function meteoLitutude(latitude , longitude) {
    try {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`)
        if (!response.ok) throw new Error(response.status)
            let data = await response.json()
        setLatitudeMeteo(data)
    }
    catch(error){
        console.error('fetch Api météo de latitude et longitude' , error)
     }
}
