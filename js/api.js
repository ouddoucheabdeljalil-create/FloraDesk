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
