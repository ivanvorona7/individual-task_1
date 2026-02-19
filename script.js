
let products = [];


const productInput = document.getElementById("productInput");
const deleteInput = document.getElementById("deleteInput");
const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");


const addBtn = document.getElementById("addBtn");
const deleteBtn = document.getElementById("deleteBtn");
const searchBtn = document.getElementById("searchBtn");


function displayProducts(list = products) {
    productList.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        const li = document.createElement("li");

        li.textContent = `${i + 1}. ${list[i].name}`;

        if (list[i].bought) {
            li.classList.add("bought");
        }

        li.addEventListener("click", function () {
            toggleBought(i);
        });

        productList.appendChild(li);
    }
}

function addProduct() {
    const name = productInput.value.trim();

    if (name === "") {
        alert("Введіть назву товару!");
        return;
    }

    products.push({
        name: name,
        bought: false
    });

    productInput.value = "";
    displayProducts();
}

function deleteProduct() {
    const index = parseInt(deleteInput.value) - 1;

    if (index >= 0 && index < products.length) {
        products.splice(index, 1);
        displayProducts();
    } else {
        alert("Невірний номер товару!");
    }

    deleteInput.value = "";
}

function searchProduct() {
    const query = searchInput.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query)
    );

    displayProducts(filtered);
}


function toggleBought(index) {
    products[index].bought = !products[index].bought;
    displayProducts();
}

addBtn.addEventListener("click", addProduct);
deleteBtn.addEventListener("click", deleteProduct);
searchBtn.addEventListener("click", searchProduct);


displayProducts();
