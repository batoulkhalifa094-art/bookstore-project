var linkes1 = document.getElementById("linkes-1");
var linkes2 = document.getElementById("linkes-2");
var Name = document.getElementById("name");
var logout = document.getElementById("logout");
var cartList = document.getElementById("cart-list");
var bookCount=document.getElementById("book-count");
var removeBtns = document.querySelectorAll(".btn-remove");
var totalPrice = document.getElementById("total-price");

var nameStorage = localStorage.getItem("name");
var products = JSON.parse(localStorage.getItem('products')) || [];


if (nameStorage) {
    linkes1.style.display = "none";
    linkes2.style.display = "block";
    Name.textContent = nameStorage;
}

logout.addEventListener("click", function () {
    localStorage.clear();
    setTimeout(() => {
        location = "index.html";
    }, 1000)
});
 
function removeFromCart(id) {
    
    var existBook = products.find((item) => { return item.id === id });

    if (existBook) {
        if (existBook.count > 1) {
           
            existBook.count -= 1;
        } else {
            
            products = products.filter((item) => { return item.id !== id });
        }
    }
    localStorage.setItem('products', JSON.stringify(products));
    Draw();
}

function Draw() {
    var items_count = 0;
    var x = products.map((item) => {
        items_count += item.count;
        return (
            `
        <li class="cart-item">
            <img class="cart-cover" src="${item.img}" alt="${item.title}">
            <div class="cart-info">
                <h2>${item.title}</h2>
                <p>Quantity: ${item.count}</p>
                <p class="author">${item.author}</p>
                <p class="meta">${item.category}</p>
                <p class="price">$${item.price}</p>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${item.id})">Remove</button>
            <button class="btn-small" onclick="addToCart(${item.id})">Add to cart</button>
        </li>
      `
        )
    })

    cartList.innerHTML = x.join("")
    if (items_count > 0) {
        bookCount.textContent = items_count;
    }
    totalPrice.textContent = `$${products.reduce((total, item) => total + item.price * item.count, 0).toFixed(2)}`;
}
Draw()


function addToCart(id){
    var existBook = products.find((item) => { return item.id === id });

    if (existBook) {
        if (existBook.count >= 1) {
            
            existBook.count += 1;
        }
    }
    localStorage.setItem('products', JSON.stringify(products));
    Draw();
}
