const input = document.getElementById('item');
const botonAgregar = document.getElementById('agregar');
const botonLimpiar = document.getElementById('limpiar');
const contenedor = document.getElementById('contenedor');
let items = JSON.parse(localStorage.getItem("items")) ?? []


const eliminar = (button) => {
    const li = button.closest('li')
    const index = Array.from(contenedor.children).indexOf(li)
    li.remove()
    items.splice(index, 1)
    localStorage.setItem("items", JSON.stringify(items))
}

const crearLi = (content, container) => {
    const li = document.createElement('li')
    li.innerHTML =  `<span>${content}</span><span><button class="botoncito" onclick=eliminar(this)>X</button></span>`
    li.style =  "display: flex;justify-content: space-between;"
    li.classList.add("list-group-item")
    container.appendChild(li)
}

if (items.length > 0){
    items.forEach(item => {
        crearLi(item, contenedor)
    })
}

botonAgregar.addEventListener("click", () => {
    const valor = input.value.trim();
    if (!valor) return;
    items.push(valor);
    localStorage.setItem("items", JSON.stringify(items));
    input.value = "";
    crearLi(valor, contenedor)
})

botonLimpiar.addEventListener("click", () => {
    localStorage.removeItem("items");
    contenedor.innerHTML = "";
})  

