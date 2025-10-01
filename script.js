// Sample product data
const products = [
    { id: 1, name: "Sleeper", price: 499, discount: 40, image: "img/sleeper.webp" },
    { id: 2, name: "Jeans", price: 699, discount: 30, image: "img/jeans.webp" },
    { id: 3, name: "Cotton Kurta", price: 399, discount: 40, image: "img/cotton Kurta.webp" },
    { id: 4, name: "Suitcase", price: 1999, discount: 20, image: "img/Suitcase.webp" },
    { id: 5, name: "Shoes", price: 699, discount: 40, image: "img/shoes.webp" },
    { id: 6, name: "Kurta", price: 299, discount: 10, image: "img/Women.webp" },
    { id: 7, name: "Drone", price: 3999, discount: 20, image: "img/Drone.webp" },
    { id: 8, name: "Mobile", price: 9999, discount: 15, image: "img/poco.webp" },
    { id: 9, name: "Smartwatch", price: 1099, discount: 20, image: "img/smartwatch.webp" },
    { id: 10, name: "Sofa", price: 6999, discount: 30, image: "img/sofa 1.webp" }
];

function createProductCard(product) {
    return `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="price">₹${product.price}</div>
            <div class="discount">${product.discount}% off</div>
        </div>
    `;
}

function renderProducts(list) {
    const productGrid = document.querySelector('.product-grid');
    if (!productGrid) return;
    productGrid.innerHTML = list.map(createProductCard).join('');
}

function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    if (!searchInput) return;
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm));
        renderProducts(filtered);
    });
}

function setupCartClick() {
    const cartIcon = document.querySelector('.fa-shopping-cart');
    if (!cartIcon) return;
    cartIcon.addEventListener('click', () => {
        alert('Cart functionality coming soon!');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupSearch();
    setupCartClick();
});
