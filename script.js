let cart = [];
let nav = document.getElementById('topNav');
let lastScrollTop = 0;

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
}

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
    let trigger = document.querySelector('.cart-trigger');
    trigger.style.background = 'var(--logo-accent)';
    setTimeout(() => trigger.style.background = '', 400);
}
/* ... Keep all your existing cart, updateCart, and scroll logic ... */

// Ensuring the placeOrder also provides feedback for the new footer area if needed
function placeOrder() {
    const addr = document.getElementById('address').value;
    if (cart.length === 0) return alert("Your bag is empty!");
    if (addr.trim() === "") return alert("Please enter a delivery address.");
    
    alert("✨ Order Placed Successfully!\nShipping to: " + addr);
    cart = [];
    document.getElementById('address').value = "";
    updateCart();
    toggleCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    const list = document.getElementById('itemsList');
    const totalDisplay = document.getElementById('totalPrice');
    const countDisplay = document.getElementById('count');
    list.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div>
                <p style="font-weight:600">${item.name}</p>
                <span class="remove-btn" onclick="removeFromCart(${index})">REMOVE</span>
            </div>
            <span>₹${item.price}</span>
        `;
        list.appendChild(div);
    });

    totalDisplay.innerText = total;
    countDisplay.innerText = cart.length;
}

function placeOrder() {
    const addr = document.getElementById('address').value;
    if (cart.length === 0 || addr === "") return alert("Check your bag and address!");
    alert("Order Placed for " + addr);
    cart = [];
    updateCart();
    toggleCart();
}

// Nav Scroll Effect
window.addEventListener("scroll", () => {
    let st = window.pageYOffset || document.documentElement.scrollTop;
    nav.style.transform = (st > lastScrollTop && st > 100) ? "translateY(-100%)" : "translateY(0)";
    lastScrollTop = st;
});