let currentUser = null, cart = [], users = [];

const products = [
  { id: 1, name: "Running Shoes", category: "Footwear",    price: 59.99, emoji: "👟" },
  { id: 2, name: "Denim Jacket",  category: "Clothing",    price: 49.99, emoji: "🧥" },
  { id: 3, name: "Sunglasses",    category: "Accessories", price: 24.99, emoji: "🕶️" },
  { id: 4, name: "Backpack",      category: "Bags",        price: 39.99, emoji: "🎒" }
];

document.addEventListener("DOMContentLoaded", () => {
  showPage("login");
  renderProducts();
});

function showPage(name) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(name + "Page").classList.add("active");
  if (name === "cart") renderCart();
}

// ===== VALIDATION =====
function validatePassword(password) {
  if (password.length < 6) {
    alert("Password must be at least 6 characters.");
    return false;
  }
  if (password.length > 15) {
    alert("Password must not exceed 15 characters.");
    return false;
  }
  return true;
}

function validateEmail(email) {
  if (!email.includes("@") || !email.includes(".")) {
    alert("Enter a valid email address.");
    return false;
  }
  return true;
}

// ===== AUTH =====
function handleRegister(e) {
  e.preventDefault();
  const name     = document.getElementById("regName").value.trim();
  const email    = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value;

  if (name === "") { alert("Name is required."); return; }
  if (!validateEmail(email)) return;
  if (!validatePassword(password)) return;
  if (users.find(u => u.email === email)) { alert("Email already registered!"); return; }

  users.push({ name, email, password });
  alert("Registered successfully! Please login.");
  showPage("login");
  e.target.reset();
}

function handleLogin(e) {
  e.preventDefault();
  const email    = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!validateEmail(email)) return;
  if (!validatePassword(password)) return;

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) { alert("Invalid email or password."); return; }

  currentUser = user;
  document.getElementById("authLink").textContent = "Logout";
  document.getElementById("authLink").setAttribute("onclick", "logout()");
  showPage("catalog");
  e.target.reset();
}

function logout() {
  currentUser = null;
  cart = [];
  updateCartCount();
  document.getElementById("authLink").textContent = "Login";
  document.getElementById("authLink").setAttribute("onclick", "showPage('login')");
  showPage("login");
}

// ===== CATALOG =====
function renderProducts() {
  document.getElementById("productGrid").innerHTML = products.map(p => `
    <div class="col">
      <div class="card h-100 text-center p-2">
        <div style="font-size:40px">${p.emoji}</div>
        <b>${p.name}</b>
        <small class="text-muted">${p.category}</small>
        <p class="text-danger fw-bold">$${p.price}</p>
        <button class="btn btn-dark btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>`).join("");
}

// ===== CART =====
function addToCart(id) {
  if (!currentUser) { alert("Please login first!"); return; }
  let item = cart.find(i => i.product.id === id);
  item ? item.qty++ : cart.push({ product: products.find(p => p.id === id), qty: 1 });
  updateCartCount();
  alert("Added to cart!");
}

function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function changeQty(id, delta) {
  let item = cart.find(i => i.product.id === id);
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.product.id !== id);
  updateCartCount();
  renderCart();
}

function renderCart() {
  document.getElementById("cartItems").innerHTML = cart.length === 0
    ? `<div class="alert alert-secondary">Cart is empty.</div>`
    : cart.map(i => `
      <div class="card mb-2 p-2 d-flex flex-row align-items-center gap-3">
        <span style="font-size:30px">${i.product.emoji}</span>
        <div class="flex-grow-1">
          <b>${i.product.name}</b>
          <div class="text-muted">$${i.product.price}</div>
        </div>
        <button class="btn btn-outline-secondary btn-sm" onclick="changeQty(${i.product.id},-1)">−</button>
        <span>${i.qty}</span>
        <button class="btn btn-outline-secondary btn-sm" onclick="changeQty(${i.product.id},+1)">+</button>
      </div>`).join("");
}