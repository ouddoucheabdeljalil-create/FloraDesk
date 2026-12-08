import { fetchData,meteoCity } from "./api.js";
import { getDataFromLocaStorage } from "./storage.js";
import { afficherPlants ,  AjouteCategory ,filterByCategory,filterMulti , searchPlants,AfficherFormulaireAjoute,afficherNewPlants,SuprimerModifier } from "./plants.js";
import { calculReference ,calculUnitStock ,calculTotalMoney} from "./dashboard.js";
import { afficherMeteo  , keepAfficherMeteoAfterRefresh} from "./weather.js";

async function render(){
   await fetchData()


let data = getDataFromLocaStorage().plants
console.log(data)

AjouteCategory(data)

filterMulti(data)
searchPlants(data)
filterByCategory(data)
afficherPlants(data)
AfficherFormulaireAjoute()
afficherNewPlants(data)
SuprimerModifier(data)
calculReference(data)
calculUnitStock(data)
calculTotalMoney(data)
afficherMeteo()
keepAfficherMeteoAfterRefresh()
}
render();


