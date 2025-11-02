
const products = [
  { id: 1, name: "Kopi Arabica Premium", price: 35000, image: "kopi arabian.jpg.jpg" },
  { id: 2, name: "Coklat Latte", price: 28000, image: "coklat.jpg.jpg" },
  { id: 3, name: "seblak", price: 22000, image: "seblak.jpg.jpg" },
  { id: 4, name: "Sandwich Spesial", price: 30000, image: "sanwid.jpg.jpg" },
  { id: 5, name: "jus alpukat", price: 27000, image: "alpukat.jpg.jpg" },
  { id: 6, name: "pentol pedas", price: 25000, image: "pentol.jpg.jpg" },
  { id: 7, name: "bakso", price: 28000, image: "bakso.jpg.jpg" },
  

  
];

let cart = [];

const productList = document.getElementById("product-list");
productList.innerHTML = products.map(p => `
  <div class="col-md-4 mb-4">
    <div class="card shadow-sm">
      <img src="${p.image}" class="card-img-top" alt="${p.name}">
      <div class="card-body">
        <h5 class="fw-semibold text-light">${p.name}</h5>
        <p class="text-warning fw-bold">Rp${p.price.toLocaleString()}</p>
        <button class="btn btn-warning btn-sm" onclick="addToCart(${p.id})"><i class="bi bi-cart-plus"></i> Tambah</button>
      </div>
    </div>
  </div>
`).join("");

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}


function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const cartCount = document.getElementById("cart-count");

  let total = 0;
  cartItems.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div>${item.name} <span class="text-muted">x${item.qty}</span></div>
        <div>
          <span class="text-warning fw-bold">Rp${(item.price * item.qty).toLocaleString()}</span>
          <button class="btn btn-sm btn-outline-danger ms-2" onclick="removeItem(${item.id})">🗑️</button>
        </div>
      </div>`;
  }).join("") || "<p class='text-muted text-center'>Keranjang masih kosong.</p>";

  cartTotal.innerText = `Rp${total.toLocaleString()}`;
  cartCount.innerText = cart.length;
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }
  cart = [];
  updateCart();
  const modalCart = bootstrap.Modal.getInstance(document.getElementById("cartModal"));
  modalCart.hide();
  const modalCheckout = new bootstrap.Modal(document.getElementById("checkoutModal"));
  modalCheckout.show();
});

// Buka modal keranjang
document.getElementById("btnCart").addEventListener("click", () => {
  const modal = new bootstrap.Modal(document.getElementById("cartModal"));
  modal.show();
});
