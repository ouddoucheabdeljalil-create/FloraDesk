export function setDataLocaStorage(data){
    localStorage.setItem('plants' , JSON.stringify(data))
}
export function getDataFromLocaStorage(){
    JSON.parse(localStorage.getItem('plants'))
}