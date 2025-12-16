const title = document.getElementById('title')
const price = document.getElementById('price')
const category = document.getElementById('category')
const imageURL = document.getElementById('imageURL')
const submit = document.getElementById('submit')
let dataProduct
let temp


//create product


if (localStorage.product != null) {
    dataProduct = JSON.parse(localStorage.product)
} else {
    dataProduct = [{
        title: "dior pink mini lady bag",
        price: "2999",
        category: "accessories",
        imageURL: "data:image/jpeg;base64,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"
    }, {
        title: "carafe white ceramic with a lily dior motif in relief",
        price: "250",
        category: "decorations",
        imageURL: "data:image/jpeg;base64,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"
    }, {
        title: "tiffany knot - tiffany&co",
        price: "9600",
        category: "accessories",
        imageURL: "data:image/jpeg;base64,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"
    }]
    localStorage.setItem("dataProduct", JSON.stringify(dataProduct))
    showData()
}
//read

function showData() {
    let table = ''
    for (let i = 0; i < dataProduct.length; i++) {
        table += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataProduct[i].title}</td>
            <td>${dataProduct[i].price}$</td>
            <td>${dataProduct[i].category}</td>
            <td><button onclick="updateData(${i})" id="update"> update</button></td>
            <td><button onclick=" deleteData(${i})" id="delete"> delete</button></td>
        </tr>`

    }
    document.getElementById('tbody').innerHTML = table
}
showData()

submit.innerHTML = 'Create'
submit.onclick = function () {
    let newProduct = {
        title: title.value.toLowerCase(),
        price: price.value,
        category: category.value.toLowerCase(),
        imageURL: imageURL.value
    }
    if (title.value != '' && price.value != '' && category.value != '' && imageURL.value != '') {
        if (submit.innerHTML == 'Create') {
            dataProduct.push(newProduct)
        } else {
            dataProduct[temp] = newProduct
            submit.innerHTML = 'Create'
        }
        clearData()
    }

    //save in localstorege

    localStorage.setItem('product', JSON.stringify(dataProduct))
    showData()

}

//clear inputs
function clearData() {
    title.value = ''
    price.value = ''
    category.value = ''
    imageURL.value = ''
}


function deleteData(i) {
    dataProduct.splice(i, 1)
    localStorage.product = JSON.stringify(dataProduct)
    showData()
}

//update
function updateData(i) {
    title.value = dataProduct[i].title;
    price.value = dataProduct[i].price;
    category.value = dataProduct[i].category;
    imageURL.value = dataProduct[i].imageURL;
    submit.innerHTML = 'update';
    temp = i;
    scroll({
        top: 0,
        behavior: 'smooth'
    })
}


