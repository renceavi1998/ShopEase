
const products = [
  {
    id: 1,
    name: "Casual T-Shirt",
    category: "Fashion",
    price: 599,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 2,
    name: "Running Shoes",
    category: "Shoes",
    price: 1499,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 3,
    name: "Classic Watch",
    category: "Accessories",
    price: 1999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
  },
  {
    id: 4,
    name: "Denim Jacket",
    category: "Fashion",
    price: 1799,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
  },
  {
    id: 5,
    name: "White Sneakers",
    category: "Shoes",
    price: 1299,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
  },
  {
    id: 6,
    name: "Sunglasses",
    category: "Accessories",
    price: 799,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 7,
    name: "Hoodie",
    category: "Fashion",
    price: 999,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
  },
  {
    id: 8,
    name: "Sports Shoes",
    category: "Shoes",
    price: 1899,
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
  }
];

let cart = [];
let selectedCategory = "All";

// Display products
function displayProducts(items) {
  const grid = document.getElementById("product-grid");

  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  items.forEach(product => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <div class="product-info">
          <h3>${product.name}</h3>
          <p>${product.category}</p>
          <p class="price">₹${product.price}</p>
          <button class="add-button"
            onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    `;
  });
}

// Add product to cart
function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
}

// Update cart
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Your cart is empty.</p>';
  }

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <p>₹${item.price} × ${item.quantity}</p>
          <button class="remove-button"
            onclick="removeFromCart(${item.id})">
            Remove
          </button>
        </div>
        <strong>₹${item.price * item.quantity}</strong>
      </div>
    `;
  });

  cartCount.textContent = count;
  cartTotal.textContent = total.toLocaleString("en-IN");
}

// Remove product
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Category filter
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;

    document.querySelectorAll(".filter").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    filterProducts();
  });
});

// Search products
document.getElementById("search").addEventListener("input", filterProducts);

function filterProducts() {
  const searchValue =
    document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchValue);

    return matchesCategory && matchesSearch;
  });

  displayProducts(filtered);
}

// Open and close cart
document.getElementById("cart-button").addEventListener("click", () => {
  document.getElementById("cart-overlay").classList.add("show");
});

document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-overlay").classList.remove("show");
});

document.getElementById("cart-overlay").addEventListener("click", event => {
  if (event.target.id === "cart-overlay") {
    event.currentTarget.classList.remove("show");
  }
});

// Demo checkout
document.getElementById("checkout-button").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your shopping cart is empty!");
    return;
  }

  alert("Demo checkout successful! Payment is not connected.");
});

// Initial website load
displayProducts(products);
updateCart();
