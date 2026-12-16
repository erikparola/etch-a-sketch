const griglia = document.querySelector("#griglia");
function creaGriglia (numero){
let dimensione = 960/numero;

for (let i = 0; i < numero ** 2; i++){
    const elementodiv = document.createElement("div")
griglia.appendChild(elementodiv)
    elementodiv.style.width = dimensione+"px"
    elementodiv.style.height = dimensione+"px"
elementodiv.addEventListener("mouseenter", function(){
   
    let red = Math.floor(Math.random() * 256)
let green = Math.floor(Math.random() * 256)
let blue = Math.floor(Math.random() * 256)
let colore = `rgb(${red}, ${green}, ${blue})`
 elementodiv.style.backgroundColor = colore
})

}


}
creaGriglia(16)

const pulsanteDimensione = document.querySelector("#grandezza")

pulsanteDimensione.addEventListener("click", function() {

const richiediDimensione = Number(prompt("Quanti quadratini desideri per lato?"))
if (richiediDimensione >= 1 && richiediDimensione <= 100 && Number.isInteger(richiediDimensione)){
griglia.replaceChildren()
creaGriglia (richiediDimensione)}})

