const prev = document.querySelector('#prev')
const next = document.querySelector('#next')
const search = document.getElementById('search')
const productType = document.getElementById('productType')
const sortType = document.getElementById('sortType')
let slides = document.querySelectorAll('.slide')
let count = 0
next.addEventListener("click", () => {
    if (count == slides.length - 3) {
        count = 0
    }
    else
        count++
    moveSlider()
})
prev.addEventListener("click", () => {
    if (count == 0) {
        count = slides.length - 3
    }
    else
        count--
    moveSlider()
})

//return data from localstorage

const moveSlider = () => {
    slides.forEach(slide => {
        slide.style.transform = `translateX(-${count * 130}%)`
    })
}

let dataProduct
if (localStorage.product != null) {
    dataProduct = JSON.parse(localStorage.product)
} else {
    dataProduct = JSON.parse(localStorage.getItem('dataProduct'))
    showData()
}

function showData() {
    let card = ''
    for (let i = 0; i < dataProduct.length; i++) {
        card += ` 
        <div class="slide">
            <img src="${dataProduct[i].imageURL}" alt="${dataProduct[i].title}">
            <h2>${dataProduct[i].title}</h2>
            <p>${dataProduct[i].price}$</p>
            </div>
        `

    }
    document.getElementById('slider').innerHTML = card
    slides = document.querySelectorAll('.slide')
    moveSlider()

}
showData()

//search data by name

function searchData(value) {
    value = value.toLowerCase();
    let card = '';

    for (let i = 0; i < dataProduct.length; i++) {
        if (dataProduct[i].title.includes(value)) {
            card += ` 
                <div class="slide">
                <img src="${dataProduct[i].imageURL}" alt="${dataProduct[i].title}">
                <h2>${dataProduct[i].title}</h2>
                <p>${dataProduct[i].price}$</p>
                </div>
            `
        }
    }
    document.getElementById('slider').innerHTML = card
    slides = document.querySelectorAll('.slide')
    moveSlider()
}

search.addEventListener("input", () => {
    let seachValue = search.value
    searchData(seachValue)
})

//filter and sort

let currentData = [...dataProduct]

function displayData(data) {
    let card = ''
    data.forEach(item => {
        card += ` 
        <div class="slide">
        <img src="${item.imageURL}" alt="${item.title}">
        <h2>${item.title}</h2>
        <p>${item.price}$</p>
        </div>
        `
    })
    document.getElementById('slider').innerHTML = card
    slides = document.querySelectorAll('.slide')
    moveSlider()
}


//filter data by category
function filterData(value) {
    if (value === 'all') {
        currentData = [...dataProduct]
    } else {
        currentData = dataProduct.filter(item =>
            item.category.toLowerCase().includes(value.toLowerCase())
        )
    }

    displayData(currentData);
}

productType.addEventListener("change", () => {
    let filtervalue = productType.value
    filterData(filtervalue)
})

//sort data by price



function sortData(value) {
    value = value.toLowerCase()
    if (value == 'l2h') {
        currentData.sort((a, b) => a.price - b.price)
        displayData(currentData)
    }
    else if (value == 'h2l') {
        currentData.sort((a, b) => b.price - a.price)
        displayData(currentData)
    }
    else if (value == 'default') {
        displayData(currentData)
    }
}

sortType.addEventListener("change", () => {
    let sortvalue = sortType.value
    sortData(sortvalue)
})
