import { fetchData,meteoCity } from "./api.js";
import { getDataFromLocaStorage,getCityMeteo } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory,filterMulti , searchPlants,AfficherFormulaireAjoute,afficherNewPlants,SuprimerModifier } from "./plants.js";
import { calculReference ,calculUnitStock ,calculTotalMoney} from "./dashboard.js";
import { afficherMeteo } from "./weather.js";
fetchData()
// meteoApi()
meteoCity()
let data = getDataFromLocaStorage().plants
console.log(data)
afficherPlants(data)
AjouteCategory(data)
filterByCategory(data)
filterMulti(data)
searchPlants(data)
AfficherFormulaireAjoute()
afficherNewPlants(data)
SuprimerModifier(data)
calculReference(data)
calculUnitStock(data)
calculTotalMoney(data)

afficherMeteo()
// function affichier(){
//     const cityMeteo = document.getElementById('city')
    
// const degree = document.getElementById('degree')
// cityMeteo.textContent = getCityMeteo().results[0].name
// degree.textContent =getCityMeteo().results[0].elevation

// }
// affichier()
// ajouteNewPlants(()=> regex())
// ajouteNewPlants()
// console.log(sortCroissant(data))
// console.log(getDataFromLocaStorage().plants)