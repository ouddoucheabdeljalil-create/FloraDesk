import { fetchData } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory,filterMulti} from "./plants.js";

let data = getDataFromLocaStorage().plants
fetchData()
afficherPlants(data)
AjouteCategory(data)
filterByCategory(data)
filterMulti(data)
// console.log(sortCroissant(data))
// console.log(getDataFromLocaStorage().plants)