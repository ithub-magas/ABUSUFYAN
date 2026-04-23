const input = document.getElementById("text")
const btn = document.getElementById("add")
const list =document.getElementById("list")

let задачи = ["упал","встал"]

function render(){
    list.innerHTML=""

  for(let i=0; i<tasks.length;i++){
       const task = tasks[i]
       const li=document.createElement('li')
       li.textContent=task
       list.appendChild(li)
  }
}
    render()

btn.addEventListener(click , ()=>{
    tasks.push(input.value)
    re
})  