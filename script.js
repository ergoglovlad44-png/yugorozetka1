const products = [
    { id: 1, title: "Сербская розетка", price: 5, image: "https://mirremonta.md/img/product/26046/1.jpg" },
    { id: 2, title: "Боснийская розетка", price: 10, image: "https://mirremonta.md/img/product/26048/1.jpg" },
    { id: 3, title: "Черногорская розетка", price: 7, image: "https://mirremonta.md/img/product/11039/1.jpg" },
    { id: 4, title: "Хорватская розетка", price: 9, image: "https://mirremonta.md/img/product/35974/1_a.jpg" },
    { id: 5, title: "Македонская розетка", price: 13, image: "https://bricomol.md/wp-content/uploads/2021/09/jDRv4p1p-62.jpeg" },
    { id: 6, title: "Словенская розетка", price: 15, image: "https://www.fixmag.ro/userfiles/c5c67397-4a03-4ca8-b4c1-b6ef91d977ec/gallery/prizadubla-2.jpg" }
];

const cart = [];
const grid = document.getElementById('products-grid');
const cartItems = document.getElementById('cart-items');
const totalPrice = document.getElementById('total-price');
const checkoutBtn = document.getElementById('checkout-btn');

grid.innerHTML = products.map(item => `
    <div class="card">
        <img src="${item.image}">
        <h3>${item.title}</h3>
        <div class="price">$${item.price}</div>
        <button class="btn" onclick="addToCart(${item.id})">Купить</button>
    </div>
`).join('');

function addToCart(id) {
    cart.push(products.find(item => item.id === id));
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = cart.length ? cart.map(item => `
        <div class="cart-item"><span>${item.title}</span><span>$${item.price}</span></div>
    `).join('') : '<p>Корзина пуста</p>';

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalPrice.innerText = total;
    checkoutBtn.disabled = !cart.length;
}

function scrollToCatalog() {
    showCatalog();
    document.getElementById('catalog-page').scrollIntoView();
}

function showCatalog() {
    document.getElementById('cart-page').classList.add('hidden');
    document.getElementById('catalog-page').classList.remove('hidden');
}

function showCart() {
    document.getElementById('catalog-page').classList.add('hidden');
    document.getElementById('cart-page').classList.remove('hidden');
    document.getElementById('cart-page').scrollIntoView();
}

document.getElementById('clear-cart-btn').onclick = () => { cart.length = 0; updateCart(); };
checkoutBtn.onclick = () => { alert('Спасибо за покупку!'); cart.length = 0; updateCart(); };
document.getElementById('about-btn').onclick = () => { alert('О нас пока что ничего нет)'); };

updateCart();