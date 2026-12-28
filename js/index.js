var linkes1 = document.getElementById("linkes-1");
var linkes2 = document.getElementById("linkes-2");
var Name = document.getElementById("name");
var logout = document.getElementById("logout");
var container = document.getElementById("container");
var cartItemsContainer = document.getElementById("cart-items");
var Mycart = document.getElementById("Mycart");
var cartItems = document.querySelector("#cart-items div");
var cartCount = document.getElementById("cart-count");
var category = document.querySelectorAll("#category-list li a");
var search_book_list = document.getElementById("search_book");
var ShowAllBooks = document.querySelectorAll("#AllBooks");
var book_option = document.querySelectorAll("#search_book option");
var searchButton = document.querySelector(".search");

var nameStorage = localStorage.getItem("name");

var data = [
    { id: 1, title: 'Clean Code', author: 'Robert C. Martin', category: 'Programming', price: 25, img: 'images/Clean_Code.jfif' },
    { id: 2, title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', price: 20, img: 'images/Sapiens.jfif' },
    { id: 3, title: 'Cosmos', author: 'Carl Sagan', category: 'Science', price: 18, img: 'images/Cosmos.jfif' },
    { id: 4, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Novels', price: 12, img: 'images/The_Alchemist.jfif' },
    { id: 5, title: 'Atomic Habits', author: 'James Clear', category: 'Self-development', price: 22, img: 'images/Atomic_Habits.jfif' },
    { id: 6, title: '1984', author: 'George Orwell', category: 'Novels', price: 15, img: 'images/1984_George_Orwell.jfif' }
];

if (nameStorage) {
    linkes1.style.display = "none";
    linkes2.style.display = "block";
    Name.textContent = nameStorage;
}

if (localStorage.getItem('products')) {
    var cartProducts = JSON.parse(localStorage.getItem('products'));

    var items_count = 0;
    cartProducts.map((item) => {
        items_count += item.count;
        cartItems.innerHTML += `<p>${item.title} (${item.count})</p>`;
    })
    if (cartProducts.length > 0) {
        cartCount.style.display = "inline";
        cartCount.textContent = items_count
    }
} else {
    var cartProducts = [];
}

function Draw() {
    var x = data.map((item) => {
        search_book_list.innerHTML += `<option value="${item.title}">${item.title}</option> `
        return (
            `
            <article class="book">
                <img class="book-img" src="${item.img}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p class="author">${item.author}</p>
                <p class="meta">${item.category}</p>
                <p class="price">$${item.price}</p>
                <button class="btn-small" onclick="addToCart(${item.id})">Add to cart</button>
            </article>
            `
        )
    })
    container.innerHTML = x.join("")
}
Draw()

function filterByCategory(category) {
    container.innerHTML = ''
    var x = data.map((item) => {
        if (item.category === category) {
            return (
                `
                <article class="book">
                    <img class="book-img" src="${item.img}" alt="${item.title}">
                    <h3>${item.title}</h3>
                    <p class="author">${item.author}</p>
                    <p class="meta">${item.category}</p>
                    <p class="price">$${item.price}</p>
                    <button class="btn-small" onclick="addToCart(${item.id})">Add to cart</button>
                </article>
                `
            )
        }
    })
    container.innerHTML = x.join("")
}

function showSearchedBook(selectedbook) {
    container.innerHTML = ''
    var x = data.map((item) => {
        if (item.title === selectedbook) {
            return (
                `
                <article class="book">
                    <img class="book-img" src="${item.img}" alt="${item.title}">
                    <h3>${item.title}</h3>
                    <p class="author">${item.author}</p>
                    <p class="meta">${item.category}</p>
                    <p class="price">$${item.price}</p>
                    <button class="btn-small" onclick="addToCart(${item.id})">Add to cart</button>
                </article>
                `
            )
        }
    })
    container.innerHTML = x.join("")
}

function addToCart(id) {
    cartItems.innerHTML = ''
    var selectedBook = data.find((item) => { return item.id === id });

    var existBook = cartProducts.find((item) => { return item.id === id });
    if (existBook) {
        existBook.count += 1;
    } else {
        cartProducts = [...cartProducts, { ...selectedBook, count: 1 }]
    }

    cartProducts.map((item) => {
        cartItems.innerHTML += `<p>${item.title} (${item.count})</p>`;
    })
    items_count = cartProducts.reduce((total, item) => total + item.count, 0);

    cartCount.style.display = "inline";
    cartCount.textContent = items_count;

    localStorage.setItem('products', JSON.stringify(cartProducts));
}

logout.addEventListener("click", function () {
    localStorage.clear();
    setTimeout(() => {
        location = "index.html";
    }, 1000)
});

Mycart.addEventListener("click", function () {
    if (cartItemsContainer.style.display === "none") {
        cartItemsContainer.style.display = "block";
    } else {
        cartItemsContainer.style.display = "none";
    }
});

ShowAllBooks.forEach((item) => {
    item.addEventListener("click", Draw)
})

category.forEach((cat) => {
    cat.addEventListener("click", function () {
        var selectedcat = cat.textContent;
        filterByCategory(selectedcat);
    });
});

searchButton.addEventListener("submit", function (e) {
    e.preventDefault();
    var selectedbook = search_book_list.value;
    if (selectedbook === "all" || selectedbook === "") {
        Draw();
    } else {
        showSearchedBook(selectedbook);
    }
})
