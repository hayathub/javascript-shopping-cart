const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cartList = document.querySelector(".cart-container");
const itemList = document.querySelector(".items-list");
const cartTotal = document.querySelector(".cart-total");
const mobileMenu = document.querySelector(".mobile-menu");
const humburger = document.querySelector(".humburger");
const bars = document.querySelector(".fa-bars");

cartIcon.addEventListener("click", () =>
  cartTab.classList.add("cart-tab-active"),
);
closeBtn.addEventListener("click", () =>
  cartTab.classList.remove("cart-tab-active"),
);
humburger.addEventListener("click", (e) => {
  e.preventDefault();

  mobileMenu.classList.toggle("mobile-menu-active");

  bars.classList.toggle("fa-bars");
  bars.classList.toggle("fa-xmark");
});

let productList = [];
let productcart = [];

cartIcon.addEventListener("click", () => {
  cartTab.classList.add("cart-tab-active");
});

closeBtn.addEventListener("click", () => {
  cartTab.classList.remove("cart-tab-active");
});
// till here its all about the click and used eventlistnere here

const updateTotal = () => {
  let totalPrice = 0;

  document.querySelectorAll(".item").forEach((item) => {
    const price = parseFloat(
      item.querySelector(".total-item").textContent.replace("$", ""),
    );

    totalPrice += price;
  });

  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
};

const showCards = () => {
  cartList.innerHTML = "";

  productList.forEach((product) => {
    const orderCard = document.createElement("div");
    orderCard.classList.add("cart-list");

    orderCard.innerHTML = `
      <div class="cart-img">
        <img src="${product.image}" alt="${product.name}">
      </div>

      <h4>${product.name}</h4>
      <h4>${product.price}</h4>

      <a href="#" class="btn card-btn">Add to Cart</a>
    `;

    cartList.appendChild(orderCard);

    const cardBtn = orderCard.querySelector(".card-btn");

    cardBtn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(product);
    });
  });
};

const addToCart = (product) => {
  const existingProduct = productcart.find((item) => item.id === product.id);
  if (existingProduct) {
    alert("ites already added ");
    return;
  }
  productcart.push(product);

  let quantity = 1;
  let price = parseFloat(product.price.replace("$", ""));

  const cartItem = document.createElement("div");
  cartItem.classList.add("item");

  cartItem.innerHTML = `
    <div class="image-item">
      <img src="${product.image}" />
    </div>

    <div>
      <h4>${product.name}</h4>
      <h4 class="total-item">${product.price}</h4>
    </div>

    <div class="flex">
      <a href="#" class="quantity-btn minus">-</a>
      <h4 class="quantity value">${quantity}</h4>
      <a href="#" class="quantity-btn plus">+</a>
    </div>
  `;

  itemList.appendChild(cartItem);
  updateTotal();

  const plusBtn = cartItem.querySelector(".plus");
  const quantityValue = cartItem.querySelector(".quantity");
  const itemTotal = cartItem.querySelector(".total-item");
  const minusBtn = cartItem.querySelector(".minus");

  plusBtn.addEventListener("click", (e) => {
    e.preventDefault();

    quantity++;
    quantityValue.textContent = quantity;
    itemTotal.textContent = `${(price * quantity).toFixed(2)}`;
    updateTotal();
  });

  minusBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (quantity > 1) {
      quantity--;
      quantityValue.textContent = quantity;
      itemTotal.textContent = `${(price * quantity).toFixed(2)}`;
    } else {
      cartItem.remove();
      productcart = productcart.filter((item) => item.id !== product.id);
    }
    updateTotal();
  });
};

fetch("./product.json")
  .then((response) => response.json())
  .then((data) => {
    productList = data;
    showCards(); // IMPORTANT
  });
