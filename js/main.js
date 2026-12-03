import { fetchData } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory,filterMulti , searchPlants,AfficherFormulaireAjoute,afficherNewPlants,SuprimerModifier } from "./plants.js";
fetchData()
console.log(getDataFromLocaStorage().plants)
let data = getDataFromLocaStorage().plants
console.log(data , 'ddddddddddddd')
afficherPlants(data)
AjouteCategory(data)
filterByCategory(data)
filterMulti(data)
searchPlants(data)
AfficherFormulaireAjoute()
afficherNewPlants(data)
SuprimerModifier(data)
// ajouteNewPlants(()=> regex())
// ajouteNewPlants()
// console.log(sortCroissant(data))
// console.log(getDataFromLocaStorage().plants)