import { fetchData } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants } from "./plants.js";
console.log(getDataFromLocaStorage().plants)
fetchData()
afficherPlants()
