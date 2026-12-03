import { setDataLocaStorage } from "./storage.js";
export async function fetchData() {
    try {
        let response = await fetch('./data/plants.json')
        if (!response.ok) throw new Error(response.status);
        const data = await response.json()
        
      if(localStorage.getItem('plants') === null){  
        
      setDataLocaStorage(data)
      }else{return}
    }
    catch (error) { 
        console.log('erora')
        console.error('fetch data :', error) }
}
export async function meteoApi(city){
    try{
    let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`)
    if(!response.ok) throw new Error(response.status)
    let data = await response.json()
    }
    catch(error){
        console.error('fetch Api météo : ' , error)
    }
}
