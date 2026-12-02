import { fetchData } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory,filterMulti , searchPlants,AfficherFormulaireAjoute} from "./plants.js";

let data = getDataFromLocaStorage().plants
fetchData()
afficherPlants(data)
AjouteCategory(data)
filterByCategory(data)
filterMulti(data)
searchPlants(data)
AfficherFormulaireAjoute()
// console.log(sortCroissant(data))
// console.log(getDataFromLocaStorage().plants)