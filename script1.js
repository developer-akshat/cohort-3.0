const naam = document.querySelector("#name")
const email = document.querySelector("#email")
const dp = document.querySelector("#dp")
const form = document.querySelector("form")
const button = document.querySelector("button")
const main = document.querySelector("main")
const div = document.querySelector("div")
const input = document.querySelector("input")


form.addEventListener("submit",(event)=>{
  event.preventDefault()
})

button.addEventListener("click",()=>{
  if(naam.value === "")return
  if(email.value === "")return
  if(dp.value === "")return

  div.innerHTML += `<div class="card">
        <img src="${dp.value}">
        <div class="user">
        <h3>Name-${naam.value}</h3>
        <h3>Email-${email.value}</h3>
      </div>
      <button onclick="remo(this) "class="delete">Delete</button>
    </div>`
  naam.value = ""
  email.value = ""
  dp.value = ""

})

function remo(btn){
  btn.parentElement.remove()
}
