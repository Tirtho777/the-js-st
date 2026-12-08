
let darkBtn = document.getElementById("darkBtn")
let lightBtn = document.getElementById("lightBtn")
let hide = document.getElementById("hide")
let heading =  document.getElementById("heading")
let namtaNumber =  document.getElementById("namtaNumber")
let namtaBtn =  document.getElementById("namtaBtn")
let result =  document.getElementById("result")
let resultOne =  document.getElementById("resultOne")
let age = document.getElementById("age")
let ageBtn =  document.getElementById("ageBtn")

ageBtn.addEventListener("click", () => {
if(age.value >= 100){
    console.log("Now the time has come for you to die..!");
    resultOne.innerText="Now the time has come for you to die..!"
    resultOne.style.color="tomato"
}
else if(age.value >= 18){
    console.log("You are eligible to vote..!");
    resultOne.innerText="You are eligible to vote..!"
    resultOne.style.color="green"
}
else {
    resultOne.innerText="You are not eligible to vote..!"
    resultOne.style.color="red"
}

})

// else if(age.value <= 100){
//     resultOne.innerText="Now the time has come for you to die...!"
// }
// if(age.value < 18){
//     alert("You are not eligible to vote")
// }

darkBtn.addEventListener("click", () => {
    document.body.style.background = "black"
    document.body.style.color = "white"
})

lightBtn.addEventListener("click", () => {
    document.body.style.background = "white"
    document.body.style.color = "black"
})  

hide.addEventListener("click", () => {
    heading.style.display = "none"
})  

namtaBtn.addEventListener("click", () => {

    let num = namtaNumber.value

    for(let i = 1; i <= 10; i++){
        let finnalResult = `${num} x ${i} = ${num * i} <br>`;
        result.innerHTML += finnalResult
    }
    namtaNumber.value = ""




})




// let team = ["Tirtho", "Riya"]