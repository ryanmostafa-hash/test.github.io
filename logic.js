const button = document.getElementById('my-button')

button.addEventListener("click",move)

function move() {
    let left = Math.random() * 90;
    button.style.left = left + "%"

     let top = Math.random() * 90;
    button.style.top = top + "%"
    



}