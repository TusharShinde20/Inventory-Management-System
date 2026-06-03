let products =
JSON.parse(localStorage.getItem("products")) || [];

function saveData() {
    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );
}

function displayProducts() {

    let table =
    document.getElementById("productTable");

    table.innerHTML = "";

    products.forEach((product,index)=>{

        table.innerHTML += `
        <tr>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>₹${product.price}</td>
            <td>${product.quantity}</td>
            <td>
                <button
                class="delete-btn"
                onclick="deleteProduct(${index})">
                Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function addProduct() {

    let name =
    document.getElementById("name").value;

    let category =
    document.getElementById("category").value;

    let price =
    document.getElementById("price").value;

    let quantity =
    document.getElementById("quantity").value;

    if(
        name === "" ||
        category === "" ||
        price === "" ||
        quantity === ""
    ){
        alert("Fill all fields");
        return;
    }

    products.push({
        name,
        category,
        price,
        quantity
    });

    saveData();
    displayProducts();

    document.getElementById("name").value="";
    document.getElementById("category").value="";
    document.getElementById("price").value="";
    document.getElementById("quantity").value="";
}

function deleteProduct(index){

    products.splice(index,1);

    saveData();
    displayProducts();
}

displayProducts();