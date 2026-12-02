import { getDataFromLocaStorage, setDataLocaStorage } from "./storage.js";
const PlatsCards = document.querySelector('.plates-cards');
const category = document.querySelector('#categore')
const filter = document.querySelector('#filter')
const search = document.getElementById('search')
const formulaireBg = document.getElementById('formulaire-btn')
const formulaire = document.getElementById('formilaire')
const btnAjoute = document.getElementById('btn-ajout')
const formTitle = document.getElementById('form-title')
const formBtn = document.getElementById('btn-ajouMod')
const btnEnregister = document.getElementById('btn-ajouMod')
const formBtnAnnuler = document.getElementById('btn-annuler')
const messageNom = document.getElementById('messageNom')
const messagePrix = document.getElementById('messagePrix')
const inputNom = document.getElementById('nom-plat')
const inputPrix = document.getElementById('prix-add')
const nomScien = document.getElementById('nom-scien')
const categoreAdd = document.getElementById('categore-add')
const Exposition = document.getElementById('Exposition')
const quantite = document.getElementById('quantite')
const prixAdd = document.getElementById('prix-add')
const imageAdress = document.getElementById('image-adress')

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
export function AjouteCategory(data) {
    data.forEach((element) => {
        const list = document.getElementById(`${element.category}`)
        if (!list) {
            let option = document.createElement('option')
            option.setAttribute('id', `${element.category}`)
            option.setAttribute('value', `${element.category}`)
            option.innerHTML = element.category
            category.appendChild(option)
        }
    })
}
export function filterByCategory(data) {

    category.addEventListener('click', (e) => {

        let filtered = data.filter((element) => element.category === e.target.value)
        if (e.target.value === 'toutes') {
            PlatsCards.innerHTML = ''
            afficherPlants(data)
        }
        else {
            PlatsCards.innerHTML = ''
            afficherPlants(filtered)
        }
    })
}
function sortAtoZ(data) {
    return data.sort((a, b) => a.name.localeCompare(b.name))
}
function sortZtoA(data) {
    return data.sort((a, b) => b.name.localeCompare(a.name))
}
function sortCroissant(data) {
    return data.sort((a, b) => a.price - b.price)
}
function sortDecroissant(data) {
    return data.sort((a, b) => b.price - a.price)
}
function sortQuantity(data) {
    return data.sort((a, b) => a.quantity - b.quantity)
}
export function filterMulti(data) {
    filter.addEventListener('click', (e) => {
        switch (e.target.value) {
            case "NomA":
                PlatsCards.innerHTML = ''
                afficherPlants(sortAtoZ(data))
                break;
            case "NomZ":
                PlatsCards.innerHTML = ''
                afficherPlants(sortZtoA(data))
                break;
            case "prixCR":
                PlatsCards.innerHTML = ''
                afficherPlants(sortCroissant(data))
                break;
            case "pricDC":
                PlatsCards.innerHTML = ''
                afficherPlants(sortDecroissant(data))
                break;
            case "stock":
                PlatsCards.innerHTML = ''
                afficherPlants(sortQuantity(data))
                break;
            default:
                PlatsCards.innerHTML = ''
                afficherPlants(data)

        }
    })
}
export function searchPlants(data) {
    search.addEventListener('input', (e) => {
        let words = e.target.value
        const filtred = data.filter((element) => element.name.toLowerCase().includes(words))
        PlatsCards.innerHTML = ''
        afficherPlants(filtred)
    })
}
export function AfficherFormulaireAjoute() {
    btnAjoute.addEventListener('click', () => {
        
        formTitle.textContent = 'Ajouter une plante'
        
        formBtn.textContent = "Ajouter à l'inventaire"
        formulaire.classList.toggle('hidden-form')
        formulaireBg.classList.toggle('hidden-form')
        
      
    })
    formulaireBg.addEventListener('click', () => {
        formulaire.classList.add('hidden-form')
        formulaireBg.classList.add('hidden-form')
    })
    formBtnAnnuler.addEventListener('click', () => {
        formulaire.classList.add('hidden-form')
        formulaireBg.classList.add('hidden-form')
    })
}
export function ajouteNewPlants() {
    const data = getDataFromLocaStorage()
  
    data.plants.push({
        id: Date.now(),
        name: inputNom.value,
        scientificName: nomScien.value,
        category: categoreAdd.value,
        exposition: Exposition.value,
        watering: "Modéré",
        quantity: quantite.value,
        price: prixAdd.value,
        image: imageAdress.value
    })
    // localStorage.clear()
    setDataLocaStorage(data)
    afficherPlants(data)
    console.log(data, 'ddddddddd')
     
    
}
export function afficherNewPlants(){
      formulaire.addEventListener('submit' , (e)=>{
        e.preventDefault()
        console.log('reeee')
        regex(() => ajouteNewPlants())
        
        })
}
export function regex(func) {
    const regexNom = /^[a-zA-Z ]{2,50}$/
    const regexPrix = /^[0-9]+$/

    let nom = false
    let prix = false
   console.log('eeee')
        if (!regexNom.test(inputNom.value)) {
            messageNom.textContent = 'Saisissez un nom de 2 à 60 caractères.'

        }
        else {
            messageNom.textContent = ''
            nom = true
        }
        if (!regexPrix.test(inputPrix.value)) {
            messagePrix.textContent = 'Saisissez un prix unitaire supérieur à 0 DH.'
        }
        else {
            messagePrix.textContent = ''
            prix = true
        }
        if (nom === true && prix === true) {
            func()
            formulaire.classList.add('hidden-form')
            formulaireBg.classList.add('hidden-form')
        }
        
   

}

// export function AfficherFormulaireModifier(){

// }
