let products = getProducts();
let currentFilter = "all";
let currentSearch = "";
let currentSort = "default";
let sliderOffset = 0;

const productSlider = document.getElementById("productSlider");
const sliderViewport = document.getElementById("sliderViewport");
const noResults = document.getElementById("noResults");
const filterButtons = document.getElementById("filterButtons");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const sliderPrev = document.getElementById("sliderPrev");
const sliderNext = document.getElementById("sliderNext");

function getFilteredProducts() {
  let result = products.filter(product => {
    const matchesFilter = currentFilter === "all" || product.category === currentFilter;
    const matchesSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (currentSort === "price-asc") {
    result = result.slice().sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    result = result.slice().sort((a, b) => b.price - a.price);
  }

  return result;
}

function buildProductCard(product) {
  const descHtml = product.desc ? `<p class="product-desc">${product.desc}</p>` : "";

  return `
    <div class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-info">
        <span class="product-category">${getCategoryLabel(product.category)}</span>
        <h3 class="product-name">${product.name}</h3>
        ${descHtml}
        <div class="product-footer">
          <span class="product-price">$${product.price}</span>
          <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

function renderProducts() {
  const filtered = getFilteredProducts();

  noResults.style.display = filtered.length === 0 ? "block" : "none";

  productSlider.innerHTML = filtered.map(buildProductCard).join("");

  sliderOffset = 0;
  productSlider.style.transform = "translateX(0px)";
  updateSliderArrows();
}

function getSlideStep() {
  const firstCard = productSlider.querySelector(".product-card");
  if (!firstCard) return 0;

  const trackStyle = window.getComputedStyle(productSlider);
  const gap = parseInt(trackStyle.gap) || 30;
  return firstCard.offsetWidth + gap;
}

function updateSliderArrows() {
  const maxOffset = Math.max(productSlider.scrollWidth - sliderViewport.clientWidth, 0);
  sliderPrev.disabled = sliderOffset <= 0;
  sliderNext.disabled = sliderOffset >= maxOffset;
}

sliderNext.addEventListener("click", () => {
  const step = getSlideStep();
  const maxOffset = Math.max(productSlider.scrollWidth - sliderViewport.clientWidth, 0);
  sliderOffset = Math.min(sliderOffset + step, maxOffset);
  productSlider.style.transform = `translateX(-${sliderOffset}px)`;
  updateSliderArrows();
});

sliderPrev.addEventListener("click", () => {
  const step = getSlideStep();
  sliderOffset = Math.max(sliderOffset - step, 0);
  productSlider.style.transform = `translateX(-${sliderOffset}px)`;
  updateSliderArrows();
});

filterButtons.addEventListener("click", (e) => {
  if (!e.target.classList.contains("filter-btn")) return;

  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  e.target.classList.add("active");

  currentFilter = e.target.dataset.filter;
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  currentSearch = e.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

window.addEventListener("resize", () => {
  sliderOffset = 0;
  productSlider.style.transform = "translateX(0px)";
  updateSliderArrows();
});


let cart = [];

productSlider.addEventListener("click", (e) => {
  if (!e.target.classList.contains("add-to-cart")) return;

  const id = Number(e.target.dataset.id);
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
});

function updateCart() {
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartCount.textContent = cart.length;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="cart-empty">Your cart is empty.</p>`;
  } else {
    cartItems.innerHTML = cart.map((item, index) => `
      <div class="cart-item">
        <div>
          <p class="cart-item-name">${item.name}</p>
          <span class="cart-item-price">$${item.price}</span>
        </div>
        <button class="cart-item-remove" data-index="${index}">Remove</button>
      </div>
    `).join("");
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = `$${total}`;
}

document.getElementById("cartItems").addEventListener("click", (e) => {
  if (!e.target.classList.contains("cart-item-remove")) return;
  const index = Number(e.target.dataset.index);
  cart.splice(index, 1);
  updateCart();
});

const cartPanel = document.getElementById("cartPanel");
const cartBackdrop = document.getElementById("cartBackdrop");

function openCart() {
  cartPanel.classList.add("open");
  cartBackdrop.classList.add("visible");
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartBackdrop.classList.remove("visible");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "home";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinkEls.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });

  const backToTop = document.getElementById("backToTop");
  if (window.scrollY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


function validateContactForm() {
  const name = document.getElementById("contactName");
  const email = document.getElementById("contactEmail");
  const message = document.getElementById("contactMessage");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");

  let isValid = true;

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  if (name.value.trim().length < 2) {
    nameError.textContent = "Please enter your full name.";
    isValid = false;
  }

  if (!email.value.trim().includes("@")) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
  }

  if (message.value.trim() === "") {
    messageError.textContent = "Please enter a message.";
    isValid = false;
  }

  return isValid;
}

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const formMessage = document.getElementById("contactFormMessage");

  if (validateContactForm()) {
    formMessage.textContent = "Thank you! Your message has been sent.";
    e.target.reset();
  } else {
    formMessage.textContent = "";
  }
});

document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("newsletterEmail");
  const message = document.getElementById("newsletterMessage");

  if (email.value.trim().includes("@")) {
    message.textContent = "You're subscribed! Welcome to The Royal Perfume.";
    e.target.reset();
  } else {
    message.textContent = "Please enter a valid email address.";
  }
});

renderProducts();
updateCart();
