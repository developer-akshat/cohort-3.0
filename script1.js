const add = document.querySelector(".save")
const input = document.querySelector("input")
const todo = document.querySelector(".li")

add.addEventListener("click",()=>{
const main = document.createElement("div")
const content = document.createElement("div")
const save = document.createElement("button")
const edit = document.createElement("button")
const del = document.createElement("button")
const input = document.querySelector("input")

const value = input.value
if(value.trim() === "") return;



main.classList.add("li-card")
content.classList.add("content")
save.classList.add("save")
edit.classList.add("edit")
del.classList.add("del")

del.innerText = "Delete"
edit.innerText = "Edit"
save.innerText = "Save"
content.innerText = input.value;


main.style.display = "flex"
main.style.padding = "10px"
main.style.height = "50%"
main.style.width = "100%"


content.style.width = "70%"
content.style.minHeight = "50%"
content.style.maxHeight = "auto"
content.style.backgroundColor = "#e5cfcf"
content.style.borderRadius = "15px"
content.style.display = "flex"
content.style.alignItems = "center"
content.style.paddingLeft = "20px"
content.style.marginRight = "10px"
content.style.fontSize = "20px"
content.style.flex = "0,0,auto"
content.style.fontFamily = "system-ui"

save.style.marginRight = "10px"
save.style.display = "none"
del.style.marginRight = "10px"
edit.style.marginRight = "10px"





del.innerText = "Delete"
 


del.addEventListener("click",()=>{
  main.remove()
})
edit.addEventListener("click",()=>{
  content.contentEditable = true
  content.focus()
 
        edit.style.display = "none"  
        save.style.display = "inline"
})
save.addEventListener("click",()=>{
    
    if(content.innerText.trim() === "") return
    content.contentEditable = false;
    save.style.display = "none"   
    edit.style.display = "inline"  
})
main.append(content,save,edit,del)
todo.appendChild(main)

input.value = "";
})