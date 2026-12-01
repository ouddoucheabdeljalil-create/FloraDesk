import { fetchData } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory} from "./plants.js";
// console.log(getDataFromLocaStorage().plants)
let data = getDataFromLocaStorage().plants
fetchData()
afficherPlants(data)
AjouteCategory(data)
filterByCategory(data)
