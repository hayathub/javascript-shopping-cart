const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
//const cartList = document.querySelector(".cart-container");

const itemList = document.querySelector(".items-list");
let productList = [];

cartIcon.addEventListener("click", () => {
  cartTab.classList.add("cart-tab-active");
});

closeBtn.addEventListener("click", () => {
  cartTab.classList.remove("cart-tab-active");
});
// till here its all about the click and used eventlistnere here
/*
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
      <a href="#" class="quantity-btn">-</a>
      <h4 class="quantity value">1</h4>
      <a href="#" class="quantity-btn">+</a>
    </div>
  `;

  itemList.appendChild(cartItem);
};

fetch("./product.json")
  .then((response) => response.json())
  .then((data) => {
    productList = data;
    showCards(); // IMPORTANT
  });
*/
