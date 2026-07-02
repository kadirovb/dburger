const productBtns = document.querySelectorAll(".wrapper__list-btn");
const basketOpen = document.querySelector(".wrapper__navbar-btn");
const basketCount = document.querySelector(".warapper__navbar-count");
const basketClose = document.querySelector(".wrapper__navbar-close");
const basketModal = document.querySelector(".wrapper__navbar-basket");
const basketCheckList = document.querySelector(".wrapper__navbar-checklist");
const basketTotalPrice = document.querySelector(".wrapper__navbar-totalprice");

basketOpen.addEventListener("click", function () {
  basketModal.classList.add("active");
});
basketClose.addEventListener("click", function () {
  basketModal.classList.remove("active");
});

const products = {
  crazy: {
    name: "Crazy",
    price: 31000,
    image: "images/products/burger-1.png",
    amount: 0,
    get totalSum() {
      return this.amount * this.price;
    },
  },
  light: {
    name: "Light",
    price: 26000,
    image: "images/products/burger-2.png",
    amount: 0,
    get totalSum() {
      return this.amount * this.price;
    },
  },
  cheeseburger: {
    name: "CheeseBurger",
    price: 29000,
    image: "images/products/burger-3.png",
    amount: 0,
    get totalSum() {
      return this.amount * this.price;
    },
  },
  dburger: {
    name: "dBurger",
    price: 24000,
    image: "images/products/burger-4.png",
    amount: 0,
    get totalSum() {
      return this.amount * this.price;
    },
  },
};

productBtns.forEach((btn) => {
  btn.addEventListener("click", function () {
    plusMinus(this);
    basket();
  });
});

function plusMinus(btn) {
  let parent = btn.closest(".wrapper__list-card");
  let parentId = parent.getAttribute("id");
  products[parentId]["amount"]++;
}

function basket() {
  const basketProducts = [];
  let totalCount = 0;
  for (const key in products) {
    const product = products[key];
    const productCard = document.querySelector(`#${key}`);
    const productCount = productCard.querySelector(".wrapper__list-count");
    if (product.amount) {
      basketProducts.push(product);
      totalCount += product.amount;
      productCount.classList.add("active");
      basketCount.classList.add("active");
      productCount.innerHTML = product.amount;
    } else {
      productCount.classList.remove("active");
    }
    basketCount.innerHTML = totalCount;
    basketCheckList.innerHTML = "";
    for (let i = 0; i < basketProducts.length; i++) {
      basketCheckList.innerHTML += basketCard(basketProducts[i]);
    }
  }
}

function basketCard(productData) {
  const { name, price, image, amount } = productData;
  return `<div class="wrapper__navbar-product">
                <div class="wrapper__navbar-info">
                    <img src="${image}" alt="" class="wrapper__navbar-productImage">
                    <div class="wrapper__navbar-infoSub">
                        <p class="wrapper__navbar-infoName">${name}</p>
                        <p class="wrapper__navbar-infoPrice"><span>${price.toLocaleString()}</span> сум</p>
                    </div>
                </div>
                <div class="wrapper__navbar-option">
                    <button class="wrapper__navbar-symbol fa-minus">-</button>
                    <output class="wrapper__navbar-count">${amount}</output>
                    <button class="wrapper__navbar-symbol fa-plus">+</button>
                </div>
            </div>`;
}

let level = 1;
let speed = 100;

const levelText = document.querySelector("#levelup");

let timer = setInterval(() => {
  levelText.innerHTML = level + " LVL";

  if (level <= 20) {
    levelText.style.color = "aqua";
  } else if (level <= 40) {
    levelText.style.color = "blue";
  } else if (level <= 60) {
    levelText.style.color = "brown";
  } else if (level <= 80) {
    levelText.style.color = "darkgoldenrod";
  } else {
    levelText.style.color = "black";
  }

  level++;

  if (level > 100) {
    clearInterval(timer);
  }
}, speed);
