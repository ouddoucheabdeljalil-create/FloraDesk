export  function setDataLocaStorage(data){
   return localStorage.setItem('plants' , JSON.stringify(data))
}
export function getDataFromLocaStorage(){
   return JSON.parse(localStorage.getItem('plants'))
}
