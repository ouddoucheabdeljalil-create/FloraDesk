const refernce = document.getElementById('refernce')
const unitStock = document.getElementById('unit-stock')
const TotalMoney = document.getElementById('Total')

export function calculReference(data){
    refernce.textContent = data.length
}
export function calculUnitStock(data){
    unitStock.textContent = data.reduce((acc , plant) => {
        return acc + Number(plant.quantity)

    },0)
    
}
export function calculTotalMoney(data){
    TotalMoney.textContent = data.reduce((acc , plant) => {
        return acc + (Number(plant.price) * Number(plant.quantity))
    },0)
}