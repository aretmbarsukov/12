const colors = [
    { hex: "#FF5733"},
    { hex: "#33C1FF"},
    { hex: "#8E44AD"},
    { hex: "#27AE60"},
    { hex: "#F1C40F"},
    { hex: "#E67E22"},
    { hex: "#2C3E50"},
    { hex: "#ECF0F1"},
    { hex: "#C0392B"},
    { hex: "#1ABC9C"},
    { hex: "#9B59B6"},
    { hex: "#34495E"},
];

const listEl = document.querySelector('.list');
const backEl = document.querySelector('.back-drop')
const modelEl = document.querySelector('.model');
const btnEl = document.querySelector('.btn')

const createItemsMarkup = (arr) => {
    listEl.innerHTML = arr.map(({hex}, idx) => `<li class="item" style="background-color: ${hex}">${idx + 1}</li>`).join('')
}

createItemsMarkup(colors)

listEl.addEventListener('click', (event) => {
    if(event.target.nodeName !== 'LI'){
        return
    }
    const bcg = event.target.style.backgroundColor;
    backEl.style.opacity = '1';
    modelEl.style.backgroundColor = bcg;
    backEl.style.pointerEvents = 'auto';
})

btnEl.addEventListener('click', () => {
    closeModal()
})

backEl.addEventListener('click', () => {
    closeModal()
})

window.addEventListener('keydown', (event) => {
    if(event.code === 'Escape'){
        closeModal()
    }
})

function closeModal () {
    backEl.style.opacity = '0';
    backEl.style.pointerEvents = 'none';
}