const griglia = document.querySelector("#griglia");
function creaGriglia (numero){
let dimensione = 960/numero;

for (let i = 0; i < numero ** 2; i++){
    const elementodiv = document.createElement("div")
griglia.appendChild(elementodiv)
    elementodiv.style.width = dimensione+"px"
    elementodiv.style.height = dimensione+"px"

let opacita = 0


    elementodiv.addEventListener("mouseenter", function(){
        if (modalita === "random") {
let red = Math.floor(Math.random() * 256)
let green = Math.floor(Math.random() * 256)
let blue = Math.floor(Math.random() * 256)
let colore = `rgb(${red}, ${green}, ${blue})`
     
 elementodiv.style.opacity = 1
  elementodiv.style.backgroundColor = colore
}
   
else {
 
 opacita = opacita + 0.1
 if (opacita > 1) {
    opacita = 1
 }
 elementodiv.style.opacity = opacita
  elementodiv.style.backgroundColor = "black"
}})
}
}



creaGriglia(16)

const pulsanteDimensione = document.querySelector("#grandezza")

pulsanteDimensione.addEventListener("click", function() {

const richiediDimensione = Number(prompt("Quanti quadratini desideri per lato?"))
if (richiediDimensione >= 1 && richiediDimensione <= 100 && Number.isInteger(richiediDimensione)){
griglia.replaceChildren()
creaGriglia (richiediDimensione)}})

const pulsanteNero = document.querySelector("#black")
const pulsanteRandom = document.querySelector("#random")
let modalita = "black"

pulsanteNero.addEventListener("click", function() {
modalita = "black"
})

pulsanteRandom.addEventListener("click", function(){
modalita = "random"
})
