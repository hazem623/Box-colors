let lis = document.querySelectorAll("ul li");
let div = document.querySelector ("#colorBox");
div.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)"

if (localStorage.getItem("color")) {
    div.style.backgroundColor = localStorage.getItem("color");
        lis.forEach((li) => {
         li.classList.remove("active")
        })
    document.querySelector(`[data-color= "${localStorage.getItem("color")}"]`).classList.add("active")
}

lis.forEach((li) => {
    li.addEventListener("click", (eo) => {
        lis.forEach((li) => {
            li.classList.remove("active")
        })
        eo.target.classList.add("active")
        localStorage.setItem("color", eo.currentTarget.dataset.color)
        div.style.backgroundColor = eo.currentTarget.dataset.color
    })
})