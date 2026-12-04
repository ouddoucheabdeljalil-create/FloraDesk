export  function setDataLocaStorage(data){
   return localStorage.setItem('plants' , JSON.stringify(data))
}
export function getDataFromLocaStorage(){
   return JSON.parse(localStorage.getItem('plants'))
}
export function setCityMeteo(data){
    return localStorage.setItem('city' , JSON.stringify(data))
}
export function getCityMeteo(){
    return JSON.parse(localStorage.getItem('city'))
}
export function setLatitudeMeteo(data){
    return localStorage.setItem('latitude' , JSON.stringify(data))
}
export function getLatitudeMeteo(){
    return JSON.parse(localStorage.getItem('latitude'))
}
export function setCategory(data){
    return localStorage.setItem('category' , data)
}
export function getCategory(){
    return localStorage.getItem('category')
}
export function setTrie(data){
    return localStorage.setItem('trie' , data)
}
export function getTrie(){
    return localStorage.getItem('trie')
}