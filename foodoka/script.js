const menuDiv = document.getElementById("menu");

// Toast
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 1500);
}

// Get cart
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add item
function addToCart(id) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }

  saveCart(cart);
  showToast("Added to cart");
  renderMenu();
}

// Decrease item
function decreaseQty(id) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty--;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
  }

  saveCart(cart);
  renderMenu();
}

// Render menu
function renderMenu() {
  const cart = getCart();
  menuDiv.innerHTML = "";

  menu.forEach(item => {
    const cartItem = cart.find(i => i.id === item.id);

    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p class="price">₹${item.price}</p>

      ${
        cartItem
          ? `<div class="qty">
              <button onclick="decreaseQty(${item.id})">-</button>
              <span>${cartItem.qty}</span>
              <button onclick="addToCart(${item.id})">+</button>
            </div>`
          : `<button onclick="addToCart(${item.id})">Add</button>`
      }
    `;

    menuDiv.appendChild(div);
  });
}

// Start
renderMenu();