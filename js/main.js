import { fetchData,meteoCity } from "./api.js";
import { getDataFromLocaStorage,getCityMeteo } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory,filterMulti , searchPlants,AfficherFormulaireAjoute,afficherNewPlants,SuprimerModifier } from "./plants.js";
import { calculReference ,calculUnitStock ,calculTotalMoney} from "./dashboard.js";
import { afficherMeteo  , keepAfficherMeteoAfterRefresh} from "./weather.js";
fetchData()
// meteoApi()
meteoCity()
let data = getDataFromLocaStorage().plants
console.log(data)
afficherPlants(data)
AjouteCategory(data)
filterByCategory(data)
// filterMulti(data)
searchPlants(data)
AfficherFormulaireAjoute()
afficherNewPlants(data)
SuprimerModifier(data)
calculReference(data)
calculUnitStock(data)
calculTotalMoney(data)
afficherMeteo()
keepAfficherMeteoAfterRefresh()
