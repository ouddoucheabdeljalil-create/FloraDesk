// import { getDataFromLocaStorage } from "./storage.js";
const PlatsCards = document.querySelector('.plates-cards');
const category = document.querySelector('#categore')

// const data = getDataFromLocaStorage()
export function afficherPlants(data) {
   

    data.forEach((element) => {

        const article = document.createElement('article')
        article.classList.add('article-plats')

        article.innerHTML = `<div class="bg-img-bg">
                    <div class="plant-bg">
                        <p class="img-title">${element.category}</p><img class="img-affi"
                            src="${element.image}"
                            alt="">
                    </div>

                </div>
                <div>
                    <div class="plant-title">
                        <div class="card-p">
                            <h3>${element.name}</h3>
                            <p>${element.scientificName}</p>
                        </div>
                        <div class="plat-btn">
                            <button class="btn-edit"><img src="assest/edit (2).svg" alt=""></button>
                            <button class="btn-delete"><img src="assest/dalete.svg" alt=""></button>
                        </div>
                    </div>
                    <div class="plant-title">
                        <div>
                            <p>Stock disponible</p>
                            <p><span>${element.quantity}</span> unités</p>
                        </div>
                        <div>
                            <p>Prix unitaire</p>
                            <p><span>${element.price}</span> DH</p>
                        </div>
                    </div>
                    <div class="last-plant">
                        <img src="assest/sun (2).svg" alt="">
                        <p>${element.watering}</p>
                    </div>
                </div>`

        PlatsCards.appendChild(article)
    })
}
export function AjouteCategory(data){
    data.forEach((element )=>{
        const list = document.getElementById(`${element.category}`)
        if(!list){
            let option = document.createElement('option')
            option.setAttribute('id' ,`${element.category}`)
            option.setAttribute('value', `${element.category}`)
            option.innerHTML = element.category
            category.appendChild(option)
        }
    })
}
export function filterByCategory(data){

    category.addEventListener('click', (e) => {
        
       let filtered = data.filter((element)=> element.category === e.target.value)
      if(e.target.value === 'toutes'){
        PlatsCards.innerHTML =''
        afficherPlants(data)
      }
      else{
        PlatsCards.innerHTML = ''
        afficherPlants(filtered)
      }
    })
}