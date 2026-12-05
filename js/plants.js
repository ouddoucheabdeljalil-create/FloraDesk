import { getDataFromLocaStorage, setDataLocaStorage, setCategory, getCategory, getTrie, setTrie } from "./storage.js";
import { calculTotalMoney, calculUnitStock, calculReference } from './dashboard.js'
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
const formAjoute = document.getElementById('form-modAjo')
const inputPrix = document.getElementById('prix-add')
const nomScien = document.getElementById('nom-scien')
const categoreAdd = document.getElementById('categore-add')
const Exposition = document.getElementById('Exposition')
const quantite = document.getElementById('quantite')
const prixAdd = document.getElementById('prix-add')
const imageAdress = document.getElementById('image-adress')
const formDelete = document.getElementById('deleteModal')
let checkId = null;

// const data = getDataFromLocaStorage()
export function afficherPlants(data) {


    data.forEach((element) => {

        const article = document.createElement('article')
        article.classList.add('article-plats')

        article.innerHTML = `<div class="bg-img-bg">
                    <div class="plant-bg">
                   
                        <p class="img-title">${element.category}</p> 
                       
                    
                        <img class="img-affi"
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
                            <button class="btn-edit" data-id="${element.id}" ><img src="assest/edit (2).svg" alt="" data-action="modifier" data-id="${element.id}"></button>
                            <button class="btn-delete" data-id="${element.id}" data-action="delete"><img src="assest/dalete.svg"  data-action="delete" data-id="${element.id}" alt=""></button>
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
                        <div>
                            <img src="assest/sun (2).svg" alt="">
                            <p>${element.watering}</p>
                        </div>
                         <p ${element.quantity <= 5 ? 'class="ciritique"' : ''}>${element.quantity <= 5 ? '⚠️  Stock critique' : ''}</p>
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
            setCategory(e.target.value)
        }
        else {
            PlatsCards.innerHTML = ''
            afficherPlants(filtered)
            searchPlants(filtered)
            setCategory(e.target.value)
        }
    })
    let catego = getCategory()
    if(catego !== null){
         if (catego === 'toutes') {
        afficherPlants(data);
    } else {
        category.value = catego
        let filtered = data.filter(element => element.category === catego);

        afficherPlants(filtered);
    }
    }
   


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
               
                e.target.value = 'NomA'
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
        setTrie(e.target.value)
    })
    let sorted = getTrie()
    switch (sorted) {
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





}
export function searchPlants(data) {
    search.addEventListener('input', (e) => {
        let words = e.target.value.toLowerCase().trim()
        const filtred = data.filter((element) => element.name.toLowerCase().includes(words))
        console.log(typeof (filtred))
        console.log(filtred)
        if (filtred.length === 0) {
            document.getElementById('empty-state').classList.remove('hidden')
            document.getElementById('btn-reset').addEventListener('click', () => {
                search.value = ''
                afficherPlants(getDataFromLocaStorage().plants)
            })
        }
        else {
            document.getElementById('empty-state').classList.add('hidden')
        }
        PlatsCards.innerHTML = ''
        afficherPlants(filtred)
        filterMulti(filtred)
    })
}
export function AfficherFormulaireAjoute() {
    btnAjoute.addEventListener('click', () => {
        formAjoute.reset()
        checkId = null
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
    const Newdata = getDataFromLocaStorage()

    Newdata.plants.push({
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

    setDataLocaStorage(Newdata)
    PlatsCards.innerHTML = ''
    afficherPlants(Newdata.plants)

}
export function modifierPlants(data) {
    let plants = data.map((element) => {
        if (String(element.id) === String(checkId)) {
            return {
                ...element,
                name: inputNom.value,
                scientificName: nomScien.value,
                category: categoreAdd.value,
                exposition: Exposition.value,
                quantity: Number(quantite.value),
                price: Number(prixAdd.value),
                image: imageAdress.value
            }
        }

        return element
    })

    setDataLocaStorage({ plants })
    PlatsCards.innerHTML = ''
    afficherPlants(plants)

}
export function afficherNewPlants(data) {
    formulaire.addEventListener('submit', (e) => {
        e.preventDefault()

        regex(() => {
            if (checkId === null) {
                ajouteNewPlants()
                calculTotalMoney(getDataFromLocaStorage().plants)
                calculReference(getDataFromLocaStorage().plants)
                calculUnitStock(getDataFromLocaStorage().plants)
            }
            else {
                modifierPlants(data)
            }

        })
    })
}
export function regex(func) {
    const regexNom = /^[a-zA-Z ]{2,50}$/
    const regexPrix = /^[0-9]+$/
    const regexQantite = /^\d+$/
    const regexLink = /^https?:\/\/.+\..+$/
    

    let nom = false
    let prix = false
    let quantite = false
    let link = false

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
    if(!regexQantite.test(document.getElementById('quantite').value)){
        document.getElementById('messageQuantite').textContent = "La quantité doit être un nombre entier positif ou nul."
    }
    else{
        document.getElementById('messageQuantite').textContent = ''
        quantite =true
    }
    if(!regexLink.test(document.getElementById('image-adress').value)){
        document.getElementById('messageLink').textContent = "Saisissez une adresse d'image valide."
    }
    else{
         document.getElementById('messageLink').textContent = ''
         link = true
    }
    if (nom === true && prix === true && quantite ===true) {
        func()
        formulaire.classList.add('hidden-form')
        formulaireBg.classList.add('hidden-form')
    }



}
export function SuprimerModifier(data) {

    PlatsCards.addEventListener('click', (e) => {

        data.forEach((element) => {

            if (e.target.closest('button') && e.target.dataset.action === "modifier" && e.target.dataset.id === String(element.id)) {
                console.log('rrrrrrrrr')
                checkId = element.id
                formTitle.textContent = 'Modifier la plante'
                formBtn.textContent = "Enregistrer les modifications"
                formulaire.classList.toggle('hidden-form')
                formulaireBg.classList.toggle('hidden-form')
                inputNom.value = element.name
                nomScien.value = element.scientificName
                categoreAdd.value = element.category
                Exposition.value = element.exposition
                quantite.value = element.quantity
                prixAdd.value = element.price
                imageAdress.value = element.image


            }
            if (e.target.closest('button') && e.target.dataset.action === "delete" && e.target.dataset.id === String(element.id)) {
                formDelete.classList.remove('hidden')
                formDelete.addEventListener('click', (event) => {
                    if (event.target.dataset.action === 'annuler') {
                        formDelete.classList.add('hidden')
                    }
                    if (event.target.dataset.action === 'confirm') {

                        const plants = getDataFromLocaStorage().plants.filter(element => String(element.id) !== String(e.target.dataset.id))
                        formDelete.classList.add('hidden')
                        setDataLocaStorage({ plants })
                        PlatsCards.innerHTML = ''

                        afficherPlants(getDataFromLocaStorage().plants)
                        console.log(getDataFromLocaStorage().plants)
                        calculTotalMoney(getDataFromLocaStorage().plants)
                        calculReference(getDataFromLocaStorage().plants)
                        calculUnitStock(getDataFromLocaStorage().plants)
                    }
                })
            }
        })

    })


}

