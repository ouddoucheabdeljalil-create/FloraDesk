import { fetchData } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants ,  AjouteCategory} from "./plants.js";
// console.log(getDataFromLocaStorage().plants)
fetchData()
afficherPlants(getDataFromLocaStorage())
AjouteCategory(getDataFromLocaStorage())
