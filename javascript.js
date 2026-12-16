const griglia = document.querySelector("#griglia");
for (let i = 0; i < 256; i++){
    const elementodiv = document.createElement("div")
griglia.appendChild(elementodiv)
elementodiv.addEventListener("mouseenter", function(){
    elementodiv.style.backgroundColor = "black"
})
}