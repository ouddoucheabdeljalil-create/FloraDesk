import { fetchData,meteoApi } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory,filterMulti , searchPlants,AfficherFormulaireAjoute,afficherNewPlants,SuprimerModifier } from "./plants.js";
import { calculReference ,calculUnitStock ,calculTotalMoney} from "./dashboard.js";
fetchData()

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
// ajouteNewPlants(()=> regex())
// ajouteNewPlants()
// console.log(sortCroissant(data))
// console.log(getDataFromLocaStorage().plants)