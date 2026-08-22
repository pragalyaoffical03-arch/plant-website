/* =========================================================
   GREENNEST - MULTI-PAGE SITE SCRIPT
   Shared by every HTML page. Each page sets
   <body data-page="..."> and this file renders the right
   content into <main id="app"> on load.
   ========================================================= */

/* =========================================================
   PRODUCT DATABASE
   ========================================================= */

let products = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    category: "Indoor",
    type: "Tropical",
    light: "Bright Indirect",
    size: "Medium",
    price: 899,
    oldPrice: 1199,
    rating: 4.8,
    reviews: 124,
    popularity: 98,
    newest: true,
    stock: 12,
    image: "images/image1.jpg",
    description: "A beautiful tropical houseplant with iconic split leaves.",
    care: { light: "Bright indirect", water: "Weekly", pet: "Caution" },
  },
  {
    id: 2,
    name: "Snake Plant",
    category: "Indoor",
    type: "Air Purifying",
    light: "Low Light",
    size: "Medium",
    price: 599,
    oldPrice: 799,
    rating: 4.7,
    reviews: 96,
    popularity: 95,
    newest: false,
    stock: 20,
    image: "images/image2.jpg",
    description: "An easy-care plant perfect for beginners and busy homes.",
    care: { light: "Low light", water: "2 weeks", pet: "Caution" },
  },
  {
    id: 3,
    name: "Peace Lily",
    category: "Indoor",
    type: "Flowering",
    light: "Medium Light",
    size: "Medium",
    price: 699,
    oldPrice: 899,
    rating: 4.6,
    reviews: 83,
    popularity: 91,
    newest: true,
    stock: 15,
    image: "images/image3.jpg",
    description: "Elegant white flowers and lush green leaves for your home.",
    care: { light: "Medium light", water: "Weekly", pet: "Caution" },
  },
  {
    id: 4,
    name: "Aloe Vera",
    category: "Succulents",
    type: "Succulent",
    light: "Bright Direct",
    size: "Small",
    price: 349,
    oldPrice: 449,
    rating: 4.5,
    reviews: 67,
    popularity: 86,
    newest: false,
    stock: 30,
    image: "images/image4.jpg",
    description: "A low-maintenance succulent with useful gel-filled leaves.",
    care: { light: "Bright light", water: "2 weeks", pet: "Caution" },
  },
  {
    id: 5,
    name: "Jade Plant",
    category: "Succulents",
    type: "Succulent",
    light: "Bright Direct",
    size: "Small",
    price: 449,
    oldPrice: 599,
    rating: 4.7,
    reviews: 72,
    popularity: 88,
    newest: true,
    stock: 18,
    image: "images/image5.jpg",
    description: "A compact succulent with thick glossy leaves.",
    care: { light: "Bright light", water: "2 weeks", pet: "Safe" },
  },
  {
    id: 6,
    name: "ZZ Plant",
    category: "Indoor",
    type: "Air Purifying",
    light: "Low Light",
    size: "Large",
    price: 999,
    oldPrice: 1299,
    rating: 4.9,
    reviews: 143,
    popularity: 99,
    newest: false,
    stock: 9,
    image: "images/image6.jpg",
    description:
      "A highly durable plant with glossy foliage and minimal watering.",
    care: { light: "Low light", water: "2 weeks", pet: "Caution" },
  },
  {
    id: 7,
    name: "Rose Plant",
    category: "Flowering",
    type: "Flowering",
    light: "Bright Direct",
    size: "Medium",
    price: 549,
    oldPrice: 699,
    rating: 4.4,
    reviews: 51,
    popularity: 79,
    newest: true,
    stock: 14,
    image: "images/image7.jpg",
    description: "A colorful flowering plant that adds beauty to gardens.",
    care: { light: "Bright light", water: "Daily", pet: "Safe" },
  },
  {
    id: 8,
    name: "Golden Pothos",
    category: "Indoor",
    type: "Trailing",
    light: "Medium Light",
    size: "Medium",
    price: 399,
    oldPrice: 499,
    rating: 4.8,
    reviews: 108,
    popularity: 94,
    newest: false,
    stock: 25,
    image: "images/image8.jpg",
    description: "A fast-growing trailing plant with heart-shaped leaves.",
    care: { light: "Medium light", water: "Weekly", pet: "Caution" },
  },
  {
    id: 9,
    name: "Rubber Plant",
    category: "Indoor",
    type: "Tropical",
    light: "Bright Indirect",
    size: "Large",
    price: 1099,
    oldPrice: 1399,
    rating: 4.7,
    reviews: 63,
    popularity: 87,
    newest: true,
    stock: 8,
    image: "images/image9.jpg",
    description: "A bold indoor plant with large glossy leaves.",
    care: { light: "Bright indirect", water: "Weekly", pet: "Caution" },
  },
  {
    id: 10,
    name: "Lucky Bamboo",
    category: "Indoor",
    type: "Decorative",
    light: "Low Light",
    size: "Small",
    price: 299,
    oldPrice: 399,
    rating: 4.5,
    reviews: 44,
    popularity: 75,
    newest: false,
    stock: 32,
    image: "images/image10.jpg",
    description: "A compact decorative plant perfect for desks.",
    care: { light: "Low light", water: "Weekly", pet: "Safe" },
  },
  {
    id: 11,
    name: "Areca Palm",
    category: "Outdoor",
    type: "Tropical",
    light: "Bright Indirect",
    size: "Large",
    price: 1299,
    oldPrice: 1599,
    rating: 4.6,
    reviews: 74,
    popularity: 83,
    newest: true,
    stock: 11,
    image: "images/image11.jpg",
    description: "A lush palm that creates a tropical atmosphere.",
    care: { light: "Bright indirect", water: "Weekly", pet: "Safe" },
  },
  {
    id: 12,
    name: "Echeveria",
    category: "Succulents",
    type: "Succulent",
    light: "Bright Direct",
    size: "Small",
    price: 299,
    oldPrice: 399,
    rating: 4.6,
    reviews: 58,
    popularity: 81,
    newest: true,
    stock: 28,
    image: "images/image12.jpg",
    description: "A charming rosette-shaped succulent needing little care.",
    care: { light: "Bright light", water: "2 weeks", pet: "Safe" },
  },
  {
    id: 13,
    name: "Spider Plant",
    category: "Indoor",
    type: "Air Purifying",
    light: "Medium Light",
    size: "Medium",
    price: 399,
    oldPrice: 499,
    rating: 4.7,
    reviews: 86,
    popularity: 90,
    newest: false,
    stock: 21,
    image: "images/image13.jpg",
    description: "A classic beginner-friendly plant with arching leaves.",
    care: { light: "Medium light", water: "Weekly", pet: "Safe" },
  },
  {
    id: 14,
    name: "Boston Fern",
    category: "Indoor",
    type: "Tropical",
    light: "Medium Light",
    size: "Medium",
    price: 499,
    oldPrice: 649,
    rating: 4.5,
    reviews: 57,
    popularity: 77,
    newest: true,
    stock: 13,
    image: "images/image14.jpg",
    description: "A lush fern that brings a fresh woodland feeling indoors.",
    care: { light: "Medium light", water: "Often", pet: "Safe" },
  },
  {
    id: 15,
    name: "Calathea",
    category: "Indoor",
    type: "Tropical",
    light: "Low Light",
    size: "Medium",
    price: 749,
    oldPrice: 999,
    rating: 4.6,
    reviews: 69,
    popularity: 84,
    newest: true,
    stock: 10,
    image: "images/image15.jpg",
    description:
      "A decorative tropical plant with beautifully patterned leaves.",
    care: { light: "Low light", water: "Weekly", pet: "Safe" },
  },
  {
    id: 16,
    name: "Croton",
    category: "Outdoor",
    type: "Decorative",
    light: "Bright Direct",
    size: "Medium",
    price: 599,
    oldPrice: 749,
    rating: 4.4,
    reviews: 43,
    popularity: 73,
    newest: false,
    stock: 17,
    image: "images/image16.jpg",
    description: "A colorful foliage plant with vibrant tropical leaves.",
    care: { light: "Bright light", water: "Weekly", pet: "Caution" },
  },
  {
    id: 17,
    name: "Hibiscus",
    category: "Flowering",
    type: "Flowering",
    light: "Bright Direct",
    size: "Large",
    price: 649,
    oldPrice: 799,
    rating: 4.7,
    reviews: 81,
    popularity: 89,
    newest: true,
    stock: 12,
    image: "images/image17.jpg",
    description: "A tropical flowering favorite with large colorful blooms.",
    care: { light: "Bright light", water: "Daily", pet: "Safe" },
  },
  {
    id: 18,
    name: "Marigold",
    category: "Flowering",
    type: "Flowering",
    light: "Bright Direct",
    size: "Small",
    price: 249,
    oldPrice: 349,
    rating: 4.5,
    reviews: 38,
    popularity: 76,
    newest: true,
    stock: 24,
    image: "images/image18.jpg",
    description: "Cheerful golden flowers that brighten balconies and gardens.",
    care: { light: "Bright light", water: "Daily", pet: "Safe" },
  },
  {
    id: 19,
    name: "Money Plant",
    category: "Indoor",
    type: "Trailing",
    light: "Medium Light",
    size: "Medium",
    price: 299,
    oldPrice: 399,
    rating: 4.8,
    reviews: 137,
    popularity: 97,
    newest: false,
    stock: 40,
    image: "images/image19.jpg",
    description: "An easy-care trailing plant loved for its lush green vines.",
    care: { light: "Medium light", water: "Weekly", pet: "Caution" },
  },
  {
    id: 20,
    name: "Fiddle Leaf Fig",
    category: "Indoor",
    type: "Tropical",
    light: "Bright Indirect",
    size: "Large",
    price: 1499,
    oldPrice: 1899,
    rating: 4.6,
    reviews: 48,
    popularity: 80,
    newest: true,
    stock: 6,
    image: "images/image20.jpg",
    description: "A statement plant with large sculptural leaves.",
    care: { light: "Bright indirect", water: "Weekly", pet: "Caution" },
  },
  {
    id: 21,
    name: "Aglaonema",
    category: "Indoor",
    type: "Air Purifying",
    light: "Low Light",
    size: "Medium",
    price: 699,
    oldPrice: 899,
    rating: 4.7,
    reviews: 92,
    popularity: 92,
    newest: false,
    stock: 16,
    image: "images/image21.jpg",
    description: "A beautiful low-light plant with colorful foliage.",
    care: { light: "Low light", water: "Weekly", pet: "Caution" },
  },
  {
    id: 22,
    name: "Dracaena",
    category: "Indoor",
    type: "Air Purifying",
    light: "Medium Light",
    size: "Large",
    price: 899,
    oldPrice: 1099,
    rating: 4.5,
    reviews: 60,
    popularity: 82,
    newest: true,
    stock: 9,
    image: "images/image22.jpg",
    description: "A striking indoor plant with tall elegant foliage.",
    care: { light: "Medium light", water: "2 weeks", pet: "Caution" },
  },
  {
    id: 23,
    name: "String of Pearls",
    category: "Succulents",
    type: "Trailing",
    light: "Bright Indirect",
    size: "Small",
    price: 549,
    oldPrice: 699,
    rating: 4.7,
    reviews: 55,
    popularity: 85,
    newest: true,
    stock: 15,
    image: "images/image23.jpg",
    description: "A unique trailing succulent with pearl-shaped leaves.",
    care: { light: "Bright indirect", water: "2 weeks", pet: "Caution" },
  },
  {
    id: 24,
    name: "Haworthia",
    category: "Succulents",
    type: "Succulent",
    light: "Bright Indirect",
    size: "Small",
    price: 349,
    oldPrice: 449,
    rating: 4.6,
    reviews: 47,
    popularity: 78,
    newest: false,
    stock: 23,
    image: "images/image24.jpg",
    description: "A compact succulent ideal for desks and small spaces.",
    care: { light: "Bright indirect", water: "2 weeks", pet: "Safe" },
  },
  {
    id: 25,
    name: "Lavender",
    category: "Flowering",
    type: "Flowering",
    light: "Bright Direct",
    size: "Small",
    price: 449,
    oldPrice: 599,
    rating: 4.5,
    reviews: 46,
    popularity: 74,
    newest: true,
    stock: 18,
    image: "images/image25.jpg",
    description: "Fragrant purple blooms that add a calming touch.",
    care: { light: "Bright light", water: "Weekly", pet: "Safe" },
  },
  {
    id: 26,
    name: "Terracotta Planter",
    category: "Planters",
    type: "Decorative",
    light: "All Light",
    size: "Medium",
    price: 349,
    oldPrice: 449,
    rating: 4.8,
    reviews: 76,
    popularity: 90,
    newest: true,
    stock: 30,
    image: "images/image26.jpg",
    description: "Classic terracotta planter with a natural earthy finish.",
    care: { light: "Any", water: "Plant dependent", pet: "Safe" },
  },
  {
    id: 27,
    name: "Ceramic Planter",
    category: "Planters",
    type: "Decorative",
    light: "All Light",
    size: "Medium",
    price: 499,
    oldPrice: 649,
    rating: 4.7,
    reviews: 62,
    popularity: 88,
    newest: false,
    stock: 22,
    image: "images/image27.jpg",
    description: "A modern ceramic planter for stylish plant displays.",
    care: { light: "Any", water: "Plant dependent", pet: "Safe" },
  },
  {
    id: 28,
    name: "Concrete Planter",
    category: "Planters",
    type: "Decorative",
    light: "All Light",
    size: "Large",
    price: 699,
    oldPrice: 849,
    rating: 4.6,
    reviews: 44,
    popularity: 72,
    newest: true,
    stock: 12,
    image: "images/image28.jpg",
    description: "Minimal concrete planter with a modern earthy appearance.",
    care: { light: "Any", water: "Plant dependent", pet: "Safe" },
  },
  {
    id: 29,
    name: "Hanging Planter",
    category: "Planters",
    type: "Decorative",
    light: "All Light",
    size: "Medium",
    price: 599,
    oldPrice: 749,
    rating: 4.7,
    reviews: 51,
    popularity: 79,
    newest: true,
    stock: 14,
    image: "images/image29.jpg",
    description: "A beautiful hanging planter for balconies and windows.",
    care: { light: "Any", water: "Plant dependent", pet: "Safe" },
  },
  {
    id: 30,
    name: "Plant Mister",
    category: "Planters",
    type: "Decorative",
    light: "All Light",
    size: "Small",
    price: 249,
    oldPrice: 299,
    rating: 4.6,
    reviews: 39,
    popularity: 70,
    newest: false,
    stock: 35,
    image: "images/image30.jpg",
    description: "Fine-mist spray bottle for gentle plant hydration.",
    care: { light: "Any", water: "As needed", pet: "Safe" },
  },
  {
    id: 31,
    name: "Soil Scoop",
    category: "Planters",
    type: "Gardening",
    light: "All Light",
    size: "Small",
    price: 199,
    oldPrice: 249,
    rating: 4.5,
    reviews: 33,
    popularity: 68,
    newest: false,
    stock: 40,
    image: "images/image31.jpg",
    description: "Compact gardening scoop for repotting and soil handling.",
    care: { light: "Any", water: "N/A", pet: "Safe" },
  },
  {
    id: 32,
    name: "Gardening Gloves",
    category: "Planters",
    type: "Gardening",
    light: "All Light",
    size: "Medium",
    price: 299,
    oldPrice: 399,
    rating: 4.7,
    reviews: 58,
    popularity: 83,
    newest: true,
    stock: 50,
    image: "images/image32.jpg",
    description: "Comfortable protective gloves for everyday gardening.",
    care: { light: "Any", water: "N/A", pet: "Safe" },
  },
  {
    id: 33,
    name: "Pruning Shears",
    category: "Planters",
    type: "Gardening",
    light: "All Light",
    size: "Small",
    price: 399,
    oldPrice: 499,
    rating: 4.8,
    reviews: 65,
    popularity: 86,
    newest: true,
    stock: 27,
    image: "images/image33.jpg",
    description: "Sharp compact shears for pruning and plant maintenance.",
    care: { light: "Any", water: "N/A", pet: "Safe" },
  },
  {
    id: 34,
    name: "Watering Can",
    category: "Planters",
    type: "Gardening",
    light: "All Light",
    size: "Large",
    price: 699,
    oldPrice: 899,
    rating: 4.8,
    reviews: 71,
    popularity: 93,
    newest: false,
    stock: 19,
    image: "images/image34.jpg",
    description:
      "Stylish watering can designed for easy indoor and outdoor care.",
    care: { light: "Any", water: "As needed", pet: "Safe" },
  },
  {
    id: 35,
    name: "Garden Tool Set",
    category: "Planters",
    type: "Gardening",
    light: "All Light",
    size: "Medium",
    price: 899,
    oldPrice: 1199,
    rating: 4.9,
    reviews: 91,
    popularity: 96,
    newest: true,
    stock: 13,
    image: "images/image35.jpg",
    description: "A complete basic tool kit for home gardening.",
    care: { light: "Any", water: "N/A", pet: "Safe" },
  },
  {
    id: 36,
    name: "Plant Care Kit",
    category: "Planters",
    type: "Gardening",
    light: "All Light",
    size: "Medium",
    price: 999,
    oldPrice: 1299,
    rating: 4.8,
    reviews: 79,
    popularity: 94,
    newest: true,
    stock: 10,
    image: "images/image36.jpg",
    description: "An all-in-one kit for keeping your plants happy and healthy.",
    care: { light: "Any", water: "As needed", pet: "Safe" },
  },
];

/* =========================================================
   CATEGORIES
   ========================================================= */

const categories = [
  {
    name: "Indoor Plants",
    value: "Indoor",
    icon: "fa-house-chimney-window",
    description: "Bring nature into your home",
  },
  {
    name: "Outdoor Plants",
    value: "Outdoor",
    icon: "fa-tree",
    description: "Create your perfect garden",
  },
  {
    name: "Succulents",
    value: "Succulents",
    icon: "fa-seedling",
    description: "Small plants, big personality",
  },
  {
    name: "Flowering Plants",
    value: "Flowering",
    icon: "fa-fan",
    description: "Add beautiful natural colors",
  },
  {
    name: "Planters",
    value: "Planters",
    icon: "fa-jar",
    description: "Beautiful homes for plants",
  },
];

/* =========================================================
   STATE (persisted with localStorage so it works across pages)
   ========================================================= */

let cart = JSON.parse(localStorage.getItem("greennest-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("greennest-wishlist") || "[]");

let shopState = {
  search: "",
  category: "All",
  type: "All",
  light: "All",
  size: "All",
  maxPrice: 1500,
  sort: "popular",
};

let productsSort = "popular";
let selectedProduct = null;
let detailQuantity = 1;

/* =========================================================
   STORAGE
   ========================================================= */

function saveState() {
  localStorage.setItem("greennest-cart", JSON.stringify(cart));
  localStorage.setItem("greennest-wishlist", JSON.stringify(wishlist));
  updateHeaderCounts();
}

/* =========================================================
   HEADER COUNTS (every page has these elements)
   ========================================================= */

function updateHeaderCounts() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartElement = document.getElementById("cartCount");
  const wishlistElement = document.getElementById("wishlistCount");

  if (cartElement) {
    cartElement.textContent = cartCount;
    cartElement.style.display = cartCount > 0 ? "inline-flex" : "none";
  }

  if (wishlistElement) {
    wishlistElement.textContent = wishlist.length;
    wishlistElement.style.display =
      wishlist.length > 0 ? "inline-flex" : "none";
  }
}

/* =========================================================
   PAGE ROUTER
   Every page sets <body data-page="..."> — this decides
   what gets rendered into <main id="app"> on load.
   ========================================================= */

function currentPage() {
  return document.body.dataset.page || "";
}

function renderCurrentPage() {
  const page = currentPage();

  if (page === "home") renderHomeContent();
  else if (page === "shop") renderShopContent();
  else if (page === "categories") renderCategoriesPage();
  else if (page === "products") renderProductsPage();
  else if (page === "product-details") renderProductDetailsContent();
  else if (page === "about") renderAboutContent();
  else if (page === "contact") renderContactContent();
  else if (page === "wishlist") renderWishlistContent();
  else if (page === "login") renderLoginContent();
  else if (page === "offers") renderOffersPage();
  else if (page === "cart") renderCartContent();
  else if (page === "checkout") renderCheckoutContent();
  else if (page === "search") renderSearchContent();

  updateHeaderCounts();
}

/* =========================================================
   URL QUERY HELPERS
   ========================================================= */

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* =========================================================
   MOBILE MENU
   ========================================================= */

function toggleMobileMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

function closeMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  if (menu) {
    menu.classList.remove("open");
  }
}

/* =========================================================
   NAV SEARCH  →  redirects to search.html?q=...
   ========================================================= */

function submitNavSearch(event) {
  event.preventDefault();
  const value = document.getElementById("navSearch").value.trim();
  window.location.href =
    "search.html" + (value ? "?q=" + encodeURIComponent(value) : "");
}

function submitMobileSearch(event) {
  event.preventDefault();
  const value = document.getElementById("mobileSearch").value.trim();
  closeMobileMenu();
  window.location.href =
    "search.html" + (value ? "?q=" + encodeURIComponent(value) : "");
}

/* =========================================================
   NEWSLETTER SCROLL (from footer "Join GreenNest")
   ========================================================= */

function goToNewsletter() {
  const el = document.getElementById("newsletter");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = "index.html#newsletter";
  }
}

/* =========================================================
   HOME PAGE
   ========================================================= */

function renderHomeContent() {
  const featured = [...products]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 8);
  const app = document.getElementById("app");

  app.innerHTML = `
        <div class="page-view">
            <!-- HERO -->
            <section class="hero">
                <div class="container hero-grid">
                    <div class="hero-content">
                        <span class="hero-pill"><i class="fa-solid fa-leaf" style="color:var(--green-600)"></i> GreenNest Botanicals</span>
                        <h1>Bring <span>Nature</span> Home</h1>
                        <p class="hero-description">Beautiful plants and thoughtfully designed planters to create a greener, healthier space. Cultivate your own urban jungle with our premium selection.</p>
                        
                        <div class="hero-buttons">
                            <a href="shop.html" class="btn btn-primary">Shop Plants <i class="fa-solid fa-arrow-right"></i></a>
                            <a href="categories.html" class="btn btn-secondary">Explore Collection</a>
                        </div>
                        
                        <div class="hero-trust">
                            <span><i class="fa-solid fa-star" style="color:#efb434"></i> 4.9/5 Rating</span>
                            <span><i class="fa-solid fa-truck-fast"></i> Fast Delivery</span>
                            <span><i class="fa-solid fa-shield-heart"></i> Guaranteed Healthy</span>
                        </div>
                    </div>
                    
                    <div class="hero-image-wrap">
                        <div class="hero-image">
                            <img src="images/image20.jpg" alt="Beautiful indoor plant">
                        </div>
                    </div>
                </div>
            </section>

            <!-- TRUST STRIP -->
            <div class="trust-strip">
                <div class="container trust-grid">
                    <div class="trust-item">
                        <div class="trust-icon"><i class="fa-solid fa-box-open"></i></div>
                        <div>
                            <strong>Secure Packaging</strong>
                            <p>Safe delivery guaranteed</p>
                        </div>
                    </div>
                    <div class="trust-item">
                        <div class="trust-icon"><i class="fa-solid fa-leaf"></i></div>
                        <div>
                            <strong>Fresh & Healthy</strong>
                            <p>Hand-picked from nursery</p>
                        </div>
                    </div>
                    <div class="trust-item">
                        <div class="trust-icon"><i class="fa-solid fa-headset"></i></div>
                        <div>
                            <strong>Expert Support</strong>
                            <p>Free plant care advice</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- CATEGORIES -->
            <section class="section container">
                <div class="section-head text-center">
                    <span class="eyebrow">EXPLORE</span>
                    <h2 class="section-title">Shop by Category</h2>
                </div>
                <div class="category-grid">
                    ${categories
                      .map(
                        (cat) => `
                        <a href="shop.html?category=${cat.value}" class="category-card">
                            <div class="category-emoji"><i class="fa-solid ${cat.icon}"></i></div>
                            <h3>${cat.name}</h3>
                            <p>${cat.description}</p>
                            <span class="category-link">View all <i class="fa-solid fa-arrow-right"></i></span>
                        </a>
                    `,
                      )
                      .join("")}
                </div>
            </section>

            <!-- HOME ABOUT SECTION -->
            <section class="home-about">
                <div class="container home-about-grid">
                    <div class="home-about-img">
                        <img src="images/image15.jpg" alt="About GreenNest">
                    </div>
                    <div class="home-about-text">
                        <span class="eyebrow">ABOUT US</span>
                        <h2 class="section-title">Bringing the beauty of nature into your everyday spaces.</h2>
                        <p class="section-description" style="margin-bottom: 20px;">We believe in the power of plants to transform environments and uplift spirits. Our mission is to make plant parenthood accessible, enjoyable, and rewarding for everyone, from beginners to experts.</p>
                        <div class="home-stats">
                            <div class="h-stat"><h4>20+</h4><p>Categories</p></div>
                            <div class="h-stat"><h4>6000+</h4><p>Products</p></div>
                            <div class="h-stat"><h4>99%</h4><p>Satisfied</p></div>
                        </div>
                        <a href="about.html" class="btn btn-secondary" style="margin-top: 30px;">Discover Our Story</a>
                    </div>
                </div>
            </section>

            <!-- FEATURED PRODUCTS -->
            <section class="section container">
                <div class="section-head text-center">
                    <span class="eyebrow">TOP PICKS</span>
                    <h2 class="section-title">Best Sellers</h2>
                </div>
                <div class="product-grid">
                    ${featured.map((p) => productCardHTML(p)).join("")}
                </div>
                <div class="text-center" style="margin-top: 40px">
                    <a href="shop.html" class="btn btn-secondary">View All Plants</a>
                </div>
            </section>

            <!-- OFFERS PROMO -->
            <section class="section container">
                <div class="offer">
                    <div class="offer-decor"></div>
                    <div class="offer-grid">
                        <div class="offer-content">
                            <span class="offer-badge">Limited Time Offer</span>
                            <h2>Create Your Urban Jungle</h2>
                            <p>Get up to 30% off on all indoor plants this weekend. Transform your living space with our premium selection.</p>
                            <div class="offer-stats">
                                <div class="offer-stat"><strong>30%</strong><span>Discount</span></div>
                                <div class="offer-stat"><strong>24h</strong><span>Delivery</span></div>
                            </div>
                            <a href="offers.html" class="btn btn-primary">Shop Offers</a>
                        </div>
                        <div class="offer-image">
                            <img src="images/image20.jpg" alt="Special Offer">
                            <div class="offer-tag">Best Value</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- NEWSLETTER -->
            <section class="section container" id="newsletter">
                <div class="newsletter">
                    <div class="newsletter-inner text-center">
                        <div class="newsletter-icon"><i class="fa-regular fa-envelope"></i></div>
                        <h2>Plant Care Made Easy</h2>
                        <p>Subscribe to our newsletter for exclusive offers, plant care tips, and botanical inspiration delivered to your inbox.</p>
                        <form class="newsletter-form" onsubmit="subscribeNewsletter(event)">
                            <input type="email" placeholder="Enter your email address" required>
                            <button type="submit" class="btn btn-primary">Subscribe</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    `;
}

/* =========================================================
   PRODUCT CARD (links to product-details.html?id=X)
   ========================================================= */

function productCardHTML(product) {
  const wished = wishlist.includes(product.id);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  return `
        <article class="product-card">

            <div class="product-image-wrap">
                <img src="${product.image}" alt="${product.name}" onerror="imageFallback(this)">

                ${discount > 0 ? `<span class="product-sale">${discount}% OFF</span>` : ""}

                <span class="product-category">${product.category}</span>

                <button class="wishlist-btn ${wished ? "active" : ""}" onclick="toggleWishlist(${product.id})" aria-label="Add ${product.name} to wishlist">
                    <i class="fa-${wished ? "solid" : "regular"} fa-heart" aria-hidden="true"></i>
                </button>

                <button class="quick-view" onclick="openProductModal(${product.id})">
                    <i class="fa-solid fa-eye" aria-hidden="true"></i> Quick View
                </button>
            </div>

            <div class="product-content">

                <div class="product-meta">
                    <span class="category">${product.category}</span>
                    <span class="rating"><span class="star"><i class="fa-solid fa-star" aria-hidden="true"></i></span> ${product.rating} (${product.reviews})</span>
                </div>

                <a href="product-details.html?id=${product.id}" class="product-name">${product.name}</a>

                <p class="product-desc">${product.description}</p>

                <div class="product-bottom">
                    <div>
                        <span class="price">₹${product.price.toLocaleString("en-IN")}</span>
                        ${product.oldPrice ? `<span class="old-price">₹${product.oldPrice.toLocaleString("en-IN")}</span>` : ""}
                    </div>

                    <button class="add-cart" onclick="addToCart(${product.id})" aria-label="Add ${product.name} to cart">
                        <i class="fa-solid fa-cart-plus" aria-hidden="true"></i>
                    </button>
                </div>

            </div>

        </article>
    `;
}

/* =========================================================
   SHOP PAGE
   ========================================================= */

function renderShopContent() {
  // Read ?category= and ?search= from the URL (used by
  // category cards / footer links / nav search redirect).
  const urlCategory = getQueryParam("category");
  const urlSearch = getQueryParam("search");

  if (urlCategory) {
    shopState.category = urlCategory;
  }
  if (urlSearch !== null) {
    shopState.search = urlSearch;
  }

  const app = document.getElementById("app");
  const filtered = getFilteredProducts();

  app.innerHTML = `
        <div class="page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow">GreenNest Shop</span>
                    <h1>Find your perfect plant</h1>
                    <p>Browse our collection of healthy plants for homes, balconies, gardens and workspaces.</p>
                </div>
            </section>

            <div class="container shop-layout">

                <aside class="filters">
                    <div class="filters-title">
                        <h2>Filters</h2>
                        <span><i class="fa-solid fa-sliders" aria-hidden="true"></i></span>
                    </div>
                    ${filterHTML()}
                </aside>

                <section class="shop-content">

                    <div class="shop-toolbar">
                        <div class="shop-search">
                            <span class="search-icon"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></span>
                            <input id="shopSearch" type="search" value="${escapeHTML(shopState.search)}" placeholder="Search plants by name, category or type..." oninput="handleShopSearch(this.value)">
                        </div>

                        <button class="btn btn-secondary filter-mobile-btn" onclick="openFilterDrawer()">
                            <i class="fa-solid fa-sliders" aria-hidden="true"></i> Filters
                        </button>

                        <select class="shop-sort" onchange="changeSort(this.value)" aria-label="Sort products">
                            <option value="popular" ${shopState.sort === "popular" ? "selected" : ""}>Most Popular</option>
                            <option value="newest" ${shopState.sort === "newest" ? "selected" : ""}>Newest</option>
                            <option value="price-low" ${shopState.sort === "price-low" ? "selected" : ""}>Price: Low to High</option>
                            <option value="price-high" ${shopState.sort === "price-high" ? "selected" : ""}>Price: High to Low</option>
                        </select>
                    </div>

                    <div class="results-count">
                        Showing <strong>${filtered.length}</strong> of ${products.length} products
                        ${shopState.category !== "All" ? `in <strong>${shopState.category}</strong>` : ""}
                    </div>

                    ${
                      filtered.length
                        ? `<div class="product-grid filter-fade" id="shopGrid">${filtered.map(productCardHTML).join("")}</div>`
                        : `
                        <div class="no-results">
                            <div class="no-results-icon"><i class="fa-solid fa-seedling" aria-hidden="true"></i></div>
                            <h2>No plants found</h2>
                            <p>Try changing your search or removing some filters.</p>
                            <button class="btn btn-primary" onclick="resetFilters()">Clear Filters</button>
                        </div>
                        `
                    }

                </section>

            </div>

        </div>
    `;
}

/* =========================================================
   FILTER HTML
   ========================================================= */

function filterHTML() {
  return `

        <div class="filter-group">
            <label class="filter-label">Plant Category</label>
            <select class="filter-select" onchange="changeFilter('category',this.value)">
                <option value="All" ${shopState.category === "All" ? "selected" : ""}>All Categories</option>
                <option value="Indoor" ${shopState.category === "Indoor" ? "selected" : ""}>Indoor Plants</option>
                <option value="Outdoor" ${shopState.category === "Outdoor" ? "selected" : ""}>Outdoor Plants</option>
                <option value="Succulents" ${shopState.category === "Succulents" ? "selected" : ""}>Succulents</option>
                <option value="Flowering" ${shopState.category === "Flowering" ? "selected" : ""}>Flowering Plants</option>
                <option value="Planters" ${shopState.category === "Planters" ? "selected" : ""}>Planters</option>
            </select>
        </div>

        <div class="filter-group">
            <label class="filter-label">Plant Type</label>
            <select class="filter-select" onchange="changeFilter('type',this.value)">
                <option value="All" ${shopState.type === "All" ? "selected" : ""}>All Types</option>
                <option value="Tropical" ${shopState.type === "Tropical" ? "selected" : ""}>Tropical</option>
                <option value="Succulent" ${shopState.type === "Succulent" ? "selected" : ""}>Succulent</option>
                <option value="Flowering" ${shopState.type === "Flowering" ? "selected" : ""}>Flowering</option>
                <option value="Air Purifying" ${shopState.type === "Air Purifying" ? "selected" : ""}>Air Purifying</option>
                <option value="Trailing" ${shopState.type === "Trailing" ? "selected" : ""}>Trailing</option>
                <option value="Decorative" ${shopState.type === "Decorative" ? "selected" : ""}>Decorative</option>
                <option value="Gardening" ${shopState.type === "Gardening" ? "selected" : ""}>Gardening</option>
            </select>
        </div>

        <div class="filter-group">
            <label class="filter-label">Light Requirement</label>
            <select class="filter-select" onchange="changeFilter('light',this.value)">
                <option value="All" ${shopState.light === "All" ? "selected" : ""}>All Light Levels</option>
                <option value="Low Light" ${shopState.light === "Low Light" ? "selected" : ""}>Low Light</option>
                <option value="Medium Light" ${shopState.light === "Medium Light" ? "selected" : ""}>Medium Light</option>
                <option value="Bright Indirect" ${shopState.light === "Bright Indirect" ? "selected" : ""}>Bright Indirect</option>
                <option value="Bright Direct" ${shopState.light === "Bright Direct" ? "selected" : ""}>Bright Direct</option>
                <option value="All Light" ${shopState.light === "All Light" ? "selected" : ""}>All Light</option>
            </select>
        </div>

        <div class="filter-group">
            <label class="filter-label">Plant Size</label>
            <div class="size-buttons">
                ${["Small", "Medium", "Large"]
                  .map(
                    (size) => `
                    <button class="size-btn ${shopState.size === size ? "active" : ""}" onclick="changeFilter('size','${shopState.size === size ? "All" : size}')">${size}</button>
                `,
                  )
                  .join("")}
            </div>
        </div>

        <div class="filter-group">
            <label class="filter-label">Maximum Price</label>
            <div class="range-value">
                <span>₹200</span>
                <strong>₹${shopState.maxPrice}</strong>
            </div>
            <input type="range" min="200" max="1500" step="50" value="${shopState.maxPrice}" oninput="changePrice(this.value)">
        </div>

        <button class="reset-btn" onclick="resetFilters()">Reset Filters</button>
    `;
}

/* =========================================================
   FILTERING
   ========================================================= */

function getFilteredProducts() {
  let result = [...products];

  const search = shopState.search.trim().toLowerCase();

  if (search) {
    result = result.filter((product) =>
      (product.name + " " + product.category + " " + product.type)
        .toLowerCase()
        .includes(search),
    );
  }

  if (shopState.category !== "All") {
    result = result.filter(
      (product) => product.category === shopState.category,
    );
  }

  if (shopState.type !== "All") {
    result = result.filter((product) => product.type === shopState.type);
  }

  if (shopState.light !== "All") {
    result = result.filter((product) => product.light === shopState.light);
  }

  if (shopState.size !== "All") {
    result = result.filter((product) => product.size === shopState.size);
  }

  result = result.filter(
    (product) => product.price <= Number(shopState.maxPrice),
  );

  if (shopState.sort === "popular") {
    result.sort((a, b) => b.popularity - a.popularity);
  }
  if (shopState.sort === "newest") {
    result.sort((a, b) => Number(b.newest) - Number(a.newest));
  }
  if (shopState.sort === "price-low") {
    result.sort((a, b) => a.price - b.price);
  }
  if (shopState.sort === "price-high") {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}

/* =========================================================
   FILTER EVENTS (shop.html)
   ========================================================= */

function changeFilter(key, value) {
  shopState[key] = value;
  renderShopContent();
  animateGridIn();
}

function changePrice(value) {
  shopState.maxPrice = Number(value);
  renderShopContent();
  animateGridIn();
}

function changeSort(value) {
  shopState.sort = value;
  renderShopContent();
  animateGridIn();
}

function handleShopSearch(value) {
  shopState.search = value;
  renderShopContent();
  animateGridIn();
}

function resetFilters() {
  shopState = {
    search: "",
    category: "All",
    type: "All",
    light: "All",
    size: "All",
    maxPrice: 1500,
    sort: "popular",
  };
  renderShopContent();
  animateGridIn();
}

function setCategory(category) {
  window.location.href = "shop.html?category=" + encodeURIComponent(category);
}

function animateGridIn() {
  const grid = document.getElementById("shopGrid");
  if (!grid) return;
  grid.classList.remove("filter-fade");
  void grid.offsetWidth;
  grid.classList.add("filter-fade");
}

/* =========================================================
   FILTER DRAWER
   ========================================================= */

function openFilterDrawer() {
  const content = document.getElementById("mobileFilterContent");
  if (content) content.innerHTML = filterHTML();
  document.getElementById("filterDrawer").classList.add("open");
  document.body.classList.add("no-scroll");
}

function closeFilterDrawer(event) {
  if (event && event.target.id !== "filterDrawer") {
    return;
  }
  document.getElementById("filterDrawer").classList.remove("open");
  document.body.classList.remove("no-scroll");
}

/* =========================================================
   CATEGORIES PAGE
   ========================================================= */

function renderCategoriesPage() {
  const app = document.getElementById("app");

  app.innerHTML = `
        <div class="page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow">Browse GreenNest</span>
                    <h1>Shop by Category</h1>
                    <p>Every plant and essential, organized so you can find exactly what your space needs.</p>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="category-grid">
                        ${categories
                          .map((category) => {
                            const count = products.filter(
                              (p) => p.category === category.value,
                            ).length;
                            return `
                            <a href="shop.html?category=${category.value}" class="category-card">
                                <div class="category-emoji"><i class="fa-solid ${category.icon}" aria-hidden="true"></i></div>
                                <h3>${category.name}</h3>
                                <p>${category.description} · ${count} items</p>
                                <div class="category-link">Explore <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></div>
                            </a>
                            `;
                          })
                          .join("")}
                    </div>
                </div>
            </section>

        </div>
    `;
}

/* =========================================================
   PRODUCTS PAGE (full catalog, simple listing)
   ========================================================= */

function renderProductsPage() {
  const app = document.getElementById("app");

  const sorted = [...products].sort((a, b) => {
    if (productsSort === "popular") return b.popularity - a.popularity;
    if (productsSort === "newest") return Number(b.newest) - Number(a.newest);
    if (productsSort === "price-low") return a.price - b.price;
    if (productsSort === "price-high") return b.price - a.price;
    return 0;
  });

  app.innerHTML = `
        <div class="page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow">Full Catalog</span>
                    <h1>All Products</h1>
                    <p>Every plant, planter and gardening essential GreenNest offers, in one place.</p>
                </div>
            </section>

            <section class="section">
                <div class="container">

                    <div class="shop-toolbar" style="justify-content:flex-end">
                        <select class="shop-sort" onchange="changeProductsSort(this.value)" aria-label="Sort products">
                            <option value="popular" ${productsSort === "popular" ? "selected" : ""}>Most Popular</option>
                            <option value="newest" ${productsSort === "newest" ? "selected" : ""}>Newest</option>
                            <option value="price-low" ${productsSort === "price-low" ? "selected" : ""}>Price: Low to High</option>
                            <option value="price-high" ${productsSort === "price-high" ? "selected" : ""}>Price: High to Low</option>
                        </select>
                    </div>

                    <div class="results-count">Showing <strong>${sorted.length}</strong> of ${products.length} products</div>

                    <div class="product-grid filter-fade" id="productsGrid">
                        ${sorted.map(productCardHTML).join("")}
                    </div>

                </div>
            </section>

        </div>
    `;
}

function changeProductsSort(value) {
  productsSort = value;
  renderProductsPage();
}

/* =========================================================
   OFFERS PAGE
   ========================================================= */

function renderOffersPage() {
  const app = document.getElementById("app");

  const discounted = products
    .filter((p) => p.oldPrice && p.oldPrice > p.price)
    .sort(
      (a, b) =>
        (b.oldPrice - b.price) / b.oldPrice -
        (a.oldPrice - a.price) / a.oldPrice,
    );

  app.innerHTML = `
        <div class="page-view">

            <section class="section" style="padding-top:50px">
                <div class="container">
                    <div class="offer">
                        <div class="offer-decor"></div>
                        <div class="offer-grid">
                            <div class="offer-content">
                                <span class="offer-badge"><i class="fa-solid fa-bolt" aria-hidden="true"></i> Limited time</span>
                                <h2>Special Offers on your favorite plants.</h2>
                                <p>Save up to 25% across indoor, outdoor, succulent and flowering plants — while stock lasts.</p>
                                <div class="offer-stats">
                                    <div class="offer-stat"><strong>${discounted.length}</strong><span>Plants on offer</span></div>
                                    <div class="offer-stat"><strong>25%</strong><span>Max discount</span></div>
                                </div>
                            </div>
                            <div class="offer-image">
                                <img src="images/image9.jpg" alt="Indoor plants" onerror="imageFallback(this)">
                                <div class="offer-tag"><i class="fa-solid fa-tags" aria-hidden="true"></i> Up to 25% OFF</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section products-section">
                <div class="container">

                    <div class="section-head">
                        <span class="eyebrow">All discounted plants</span>
                        <h2 class="section-title">Special Offers</h2>
                    </div>

                    <div class="product-grid">
                        ${discounted.map(productCardHTML).join("")}
                    </div>

                </div>
            </section>

        </div>
    `;
}

/* =========================================================
   CART
   ========================================================= */

async function addToCart(id, quantity = 1) {
  const product = products.find((product) => product.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  const token = localStorage.getItem("greennest-user-token");

  if (token) {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/customer/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ product_id: id, quantity: quantity })
      });
      if (res.ok) {
        await syncCartFromBackend();
        showToast(`${product.name} added to your cart.`);
      }
    } catch (err) {
      console.error(err);
    }
  } else {
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    saveState();
    showToast(`${product.name} added to your cart.`);
  }

  if (currentPage() === "cart") {
    renderCartContent();
  }
}

async function removeFromCart(id) {
  const item = cart.find((product) => product.id === id);
  const token = localStorage.getItem("greennest-user-token");

  if (token && item && item.backendCartItemId) {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/customer/cart/${item.backendCartItemId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        await syncCartFromBackend();
        showToast(`${item.name} removed from cart.`);
      }
    } catch (err) {
      console.error(err);
    }
  } else {
    cart = cart.filter((product) => product.id !== id);
    saveState();
    showToast(`${item ? item.name : "Item"} removed from cart.`);
  }

  if (currentPage() === "cart") {
    renderCartContent();
  }
}

async function updateCartQuantity(id, change) {
  const item = cart.find((product) => product.id === id);
  if (!item) return;

  const targetQuantity = item.quantity + change;
  if (targetQuantity <= 0) {
    await removeFromCart(id);
    return;
  }

  if (targetQuantity > item.stock) {
    showToast("Maximum available stock reached.");
    return;
  }

  const token = localStorage.getItem("greennest-user-token");
  if (token && item.backendCartItemId) {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/customer/cart/${item.backendCartItemId}?quantity=${targetQuantity}`, {
        method: "PUT",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        await syncCartFromBackend();
      }
    } catch (err) {
      console.error(err);
    }
  } else {
    item.quantity = targetQuantity;
    saveState();
  }

  if (currentPage() === "cart") {
    renderCartContent();
  }
}

function getCartTotal() {
  return cart.reduce(
    (total, item) =>
      total + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0,
  );
}

function getCartCount() {
  return cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
}

/* =========================================================
   CART PAGE
   ========================================================= */

let appliedCoupon = null;

function renderCartContent() {
  const app = document.getElementById("app");

  if (!cart.length) {
    appliedCoupon = null;
    app.innerHTML = `
            <div class="page-view">

                <section class="page-hero">
                    <div class="container page-hero-inner">
                        <span class="eyebrow"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> GreenNest Cart</span>
                        <h1>Your Shopping Cart</h1>
                        <p>Review your plants and planters before checkout.</p>
                    </div>
                </section>

                <div class="container" style="padding:50px 0 90px">
                    <div class="empty-state">
                        <div class="empty-icon"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i></div>
                        <h2>Your Cart is Empty</h2>
                        <p>You haven't added any green companions to your cart yet.</p>
                        <button class="btn btn-primary" onclick="location.href='shop.html'">
                            <i class="fa-solid fa-seedling" aria-hidden="true"></i> Explore All Plants
                        </button>
                    </div>
                </div>

            </div>
        `;
    return;
  }

  const subtotal = getCartTotal();
  const discount = appliedCoupon === "GREEN10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal - discount >= 999 ? 0 : 79;
  const total = subtotal - discount + shipping;
  const totalItems = getCartCount();

  app.innerHTML = `
        <div class="page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Your Green Basket</span>
                    <h1>Your Shopping Cart</h1>
                    <p>You have <strong>${totalItems}</strong> item(s) ready for delivery.</p>
                </div>
            </section>

            <div class="container cart-layout">

                <div class="cart-list">

                    <div class="cart-table">

                        <div class="cart-table-head">
                            <span>Product</span>
                            <span>Price</span>
                            <span>Quantity</span>
                            <span>Subtotal</span>
                        </div>

                        ${cart
                          .map((item) => {
                            const safePrice = Number(item.price) || 0;
                            const safeQty = Number(item.quantity) || 0;
                            const safeName = item.name || "Product";
                            const safeImage = item.image || "";
                            const safeCategory = item.category || "";
                            const safeSize = item.size || "";
                            return `
                            <div class="cart-row">

                                <div class="cart-row-product">
                                    <button class="cart-remove-x" onclick="removeFromCart(${item.id})" aria-label="Remove ${safeName} from cart">
                                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                                    </button>

                                    <div class="cart-item-image">
                                        <img src="${safeImage}" alt="${safeName}" onerror="imageFallback(this)">
                                    </div>

                                    <div class="cart-item-info">
                                        <h3><a href="product-details.html?id=${item.id}">${safeName}</a></h3>
                                        <p>${[safeCategory, safeSize].filter(Boolean).join(" • ")}</p>
                                    </div>
                                </div>

                                <div class="cart-row-price" data-label="Price">₹${safePrice.toLocaleString("en-IN")}</div>

                                <div class="cart-row-qty" data-label="Quantity">
                                    <div class="qty-box">
                                        <button onclick="updateCartQuantity(${item.id},-1)" aria-label="Decrease quantity"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>
                                        <span>${safeQty}</span>
                                        <button onclick="updateCartQuantity(${item.id},1)" aria-label="Increase quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>
                                    </div>
                                </div>

                                <div class="cart-row-subtotal" data-label="Subtotal">₹${(safePrice * safeQty).toLocaleString("en-IN")}</div>

                            </div>
                        `;
                          })
                          .join("")}

                    </div>

                    <div class="cart-actions-row">
                        <div class="coupon">
                            <input id="couponInput" value="${appliedCoupon || ""}" placeholder="Coupon code (try GREEN10)" aria-label="Coupon code">
                            <button onclick="applyCoupon()">${appliedCoupon ? "Applied" : "Apply Coupon"}</button>
                        </div>

                        <button class="clear-cart-link" onclick="clearCart()">
                            <i class="fa-solid fa-trash-can" aria-hidden="true"></i> Clear Shopping Cart
                        </button>
                    </div>

                </div>

                <aside class="cart-summary">

                    <h2>Order Summary</h2>

                    <div class="summary-row"><span>Items</span><strong>${totalItems}</strong></div>
                    <div class="summary-row"><span>Sub Total</span><strong>₹${subtotal.toLocaleString("en-IN")}</strong></div>
                    ${discount > 0 ? `<div class="summary-row" style="color:var(--green-700)"><span>Coupon Discount</span><strong>-₹${discount.toLocaleString("en-IN")}</strong></div>` : ""}
                    <div class="summary-row"><span>Delivery</span><strong>${shipping === 0 ? "FREE" : "₹" + shipping}</strong></div>

                    <div class="summary-total"><span>Total</span><strong>₹${total.toLocaleString("en-IN")}</strong></div>

                    <button class="btn btn-primary checkout-btn" onclick="location.href='checkout.html'">
                        Proceed to Checkout <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </button>

                    <button class="btn btn-secondary checkout-btn" onclick="location.href='shop.html'">
                        Continue Shopping
                    </button>

                </aside>

            </div>

            <div class="container cart-features">
                <div class="cart-feature">
                    <i class="fa-solid fa-truck-fast" aria-hidden="true"></i>
                    <div>
                        <strong>Free Shipping</strong>
                        <span>Free delivery for orders above ₹999</span>
                    </div>
                </div>
                <div class="cart-feature">
                    <i class="fa-solid fa-lock" aria-hidden="true"></i>
                    <div>
                        <strong>Secure Checkout</strong>
                        <span>Multiple safe payment options</span>
                    </div>
                </div>
                <div class="cart-feature">
                    <i class="fa-solid fa-headset" aria-hidden="true"></i>
                    <div>
                        <strong>24×7 Support</strong>
                        <span>We're here whenever you need us</span>
                    </div>
                </div>
            </div>

        </div>
    `;
}

function clearCart() {
  if (!cart.length) return;

  cart = [];
  appliedCoupon = null;
  saveState();
  showToast("Your cart has been cleared.");

  if (currentPage() === "cart") {
    renderCartContent();
  }
}

/* =========================================================
   COUPON
   ========================================================= */

function applyCoupon() {
  const input = document.getElementById("couponInput");
  if (!input) return;

  const code = input.value.trim().toUpperCase();

  if (code === "GREEN10") {
    appliedCoupon = "GREEN10";
    showToast("Coupon applied! 10% discount added to your cart.");
    renderCartContent();
  } else if (code === "") {
    appliedCoupon = null;
    renderCartContent();
  } else {
    showToast("Invalid coupon. Try coupon code GREEN10.", "error");
  }
}

/* =========================================================
   WISHLIST
   ========================================================= */

async function toggleWishlist(id) {
  const product = products.find((product) => product.id === id);
  if (!product) return;

  const token = localStorage.getItem("greennest-user-token");

  if (token) {
    try {
      if (wishlist.includes(id)) {
        const resList = await fetch("http://127.0.0.1:8000/api/customer/wishlist", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (resList.ok) {
          const list = await resList.json();
          const item = list.find(w => w.product.id === id);
          if (item) {
            await fetch(`http://127.0.0.1:8000/api/customer/wishlist/${item.id}`, {
              method: "DELETE",
              headers: { "Authorization": `Bearer ${token}` }
            });
          }
        }
        showToast(`${product.name} removed from wishlist.`);
      } else {
        await fetch("http://127.0.0.1:8000/api/customer/wishlist", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ product_id: id })
        });
        showToast(`${product.name} saved to wishlist.`);
      }
      await syncWishlistFromBackend();
    } catch (err) {
      console.error(err);
    }
  } else {
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter((item) => item !== id);
      showToast(`${product.name} removed from wishlist.`);
    } else {
      wishlist.push(id);
      showToast(`${product.name} saved to wishlist.`);
    }
    saveState();
  }

  const scrollable = [
    "home",
    "shop",
    "categories",
    "products",
    "search",
    "offers",
    "wishlist",
  ];

  if (scrollable.includes(currentPage())) {
    const currentScroll = window.scrollY;
    renderCurrentPage();
    setTimeout(() => {
      window.scrollTo(0, currentScroll);
    }, 10);
  } else if (currentPage() === "product-details" && selectedProduct) {
    renderProductDetailsContent();
  }

  const modal = document.getElementById("productModal");
  if (modal && modal.classList.contains("open")) {
    renderProductModal();
  }
}

function renderWishlistContent() {
  const app = document.getElementById("app");

  const items = wishlist
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  app.innerHTML = `
        <div class="page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow">Saved plants</span>
                    <h1>Your Wishlist</h1>
                    <p>Keep your favorite plants close until you're ready to bring them home.</p>
                </div>
            </section>

            <section class="container" style="padding:50px 0 90px">
                ${
                  items.length
                    ? `<div class="product-grid">${items.map(productCardHTML).join("")}</div>`
                    : `
                    <div class="empty-state">
                        <div class="empty-icon"><i class="fa-regular fa-heart" aria-hidden="true"></i></div>
                        <h2>Your wishlist is empty</h2>
                        <p>Save plants you love and find them here later.</p>
                        <button class="btn btn-primary" onclick="location.href='shop.html'">Explore Plants</button>
                    </div>
                    `
                }
            </section>

        </div>
    `;
}

/* =========================================================
   QUICK VIEW MODAL (available on every page)
   ========================================================= */

function openProductModal(id) {
  selectedProduct = products.find((product) => product.id === id);
  if (!selectedProduct) return;

  detailQuantity = 1;
  renderProductModal();

  document.getElementById("productModal").classList.add("open");
  document.body.classList.add("no-scroll");
}

function renderProductModal() {
  const product = selectedProduct;
  if (!product) return;

  const wished = wishlist.includes(product.id);
  const modal = document.getElementById("productModalContent");
  if (!modal) return;

  modal.innerHTML = `

        <button class="modal-close" onclick="closeProductModal()" aria-label="Close product details">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>

        <div class="product-detail">

            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="imageFallback(this)">
            </div>

            <div class="detail-info">

                <span class="detail-category">${product.category}</span>
                <h2>${product.name}</h2>

                <div class="detail-rating">
                    <span class="star"><i class="fa-solid fa-star" aria-hidden="true"></i></span>
                    <strong>${product.rating}</strong>
                    <span>${product.reviews} customer reviews</span>
                </div>

                <div class="detail-price">
                    ₹${product.price.toLocaleString("en-IN")}
                    ${product.oldPrice ? `<span class="detail-old-price">₹${product.oldPrice.toLocaleString("en-IN")}</span>` : ""}
                </div>

                <p class="detail-description">${product.description}</p>

                <div class="care-grid">
                    <div class="care-card"><div class="care-icon"><i class="fa-solid fa-sun" aria-hidden="true"></i></div><strong>Light</strong><span>${product.care.light}</span></div>
                    <div class="care-card"><div class="care-icon"><i class="fa-solid fa-droplet" aria-hidden="true"></i></div><strong>Water</strong><span>${product.care.water}</span></div>
                    <div class="care-card"><div class="care-icon"><i class="fa-solid fa-paw" aria-hidden="true"></i></div><strong>Pet Safety</strong><span>${product.care.pet}</span></div>
                </div>

                <div class="detail-stock ${product.stock <= 10 ? "low" : ""}">
                    <i class="fa-solid fa-circle" aria-hidden="true"></i>
                    ${product.stock > 0 ? `${product.stock} plants available` : "Currently out of stock"}
                </div>

                <div class="detail-actions">
                    <div class="quantity">
                        <button onclick="changeDetailQuantity(-1)" aria-label="Decrease quantity"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>
                        <span id="detailQuantity">1</span>
                        <button onclick="changeDetailQuantity(1)" aria-label="Increase quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>
                    </div>

                    <button class="btn btn-primary" onclick="addDetailToCart()"><i class="fa-solid fa-cart-plus" aria-hidden="true"></i> Add to Cart</button>

                    <button class="icon-btn wishlist-toggle ${wished ? "active" : ""}" onclick="toggleWishlist(${product.id})" aria-label="Toggle wishlist">
                        <i class="fa-${wished ? "solid" : "regular"} fa-heart" aria-hidden="true"></i>
                    </button>
                </div>

                <button class="btn btn-earth" style="width:100%;margin-top:10px" onclick="buyNow(${product.id})">Buy Now</button>

                <a href="product-details.html?id=${product.id}" class="btn btn-secondary" style="width:100%;margin-top:10px">View Full Details</a>

            </div>

        </div>
    `;
}

function changeDetailQuantity(change) {
  detailQuantity += change;
  if (detailQuantity < 1) detailQuantity = 1;

  if (selectedProduct && detailQuantity > selectedProduct.stock) {
    detailQuantity = selectedProduct.stock;
  }

  const element = document.getElementById("detailQuantity");
  if (element) element.textContent = detailQuantity;
}

function addDetailToCart() {
  if (!selectedProduct) return;
  addToCart(selectedProduct.id, detailQuantity);
  closeProductModal();
}

function buyNow(id) {
  closeProductModal();

  const already = cart.find((item) => item.id === id);
  if (!already) {
    addToCart(id, 1);
  }

  window.location.href = "checkout.html";
}

function closeProductModal(event) {
  if (event && event.target.id !== "productModal") {
    return;
  }

  const modal = document.getElementById("productModal");
  if (modal) modal.classList.remove("open");
  document.body.classList.remove("no-scroll");
}

/* =========================================================
   PRODUCT DETAILS PAGE (product-details.html?id=X)
   ========================================================= */

function renderProductDetailsContent() {
  const id = parseInt(getQueryParam("id"));
  const product = products.find((p) => p.id === id);
  const app = document.getElementById("app");

  if (!product) {
    app.innerHTML = `<div class="section container text-center"><h2>Product not found</h2><a href="shop.html" class="btn btn-primary" style="margin-top:20px">Back to Shop</a></div>`;
    return;
  }

  selectedProduct = product;
  detailQuantity = 1;

  let related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  // Generate Reviews Dummy Data
  const reviews = [
    {
      name: "Rahul S.",
      date: "12 Aug 2026",
      rating: 5,
      text: "Absolutely beautiful plant! Arrived in perfect condition and packaging was top notch.",
    },
    {
      name: "Sneha M.",
      date: "05 Aug 2026",
      rating: 4,
      text: "Very healthy plant, just slightly smaller than expected. Still highly recommend.",
    },
    {
      name: "Arun K.",
      date: "28 Jul 2026",
      rating: 5,
      text: "GreenNest always delivers the best. Looks amazing in my living room.",
    },
  ];

  app.innerHTML = `
        <div class="page-view">
            <div class="section container" style="padding-top:40px;">
                <div class="breadcrumb">
                    <a href="index.html">Home</a> &nbsp;/&nbsp; <a href="shop.html">Shop</a> &nbsp;/&nbsp; ${product.name}
                </div>
                
                <div class="product-detail" style="margin-top: 30px;">
                    <div class="detail-gallery">
                        <div class="detail-image" style="position:relative;">
                            ${discount > 0 ? `<span class="product-sale detail-discount">${discount}% OFF</span>` : ""}
                            <img src="${product.image}" id="mainDetailImage" alt="${product.name}" onerror="imageFallback(this)">
                        </div>
                        <div class="thumb-gallery">
                            <div class="thumb-item active" onclick="updateMainImage('${product.image}', this)">
                                <img src="${product.image}" onerror="imageFallback(this)">
                            </div>
                            <div class="thumb-item" onclick="updateMainImage('${product.image}', this)" style="filter: brightness(0.8);">
                                <img src="${product.image}" onerror="imageFallback(this)">
                            </div>
                            <div class="thumb-item" onclick="updateMainImage('${product.image}', this)" style="filter: sepia(0.3);">
                                <img src="${product.image}" onerror="imageFallback(this)">
                            </div>
                        </div>
                    </div>
                    
                    <div class="detail-info" style="padding: 0 20px;">
                        <span class="detail-category">${product.category}</span>
                        <div style="display:flex; align-items:center; gap:12px; margin: 10px 0; flex-wrap:wrap;">
                            <h1 style="font-size: 30px; font-weight: 950; color: var(--green-950); margin:0;">${product.name}</h1>
                            <span class="stock-badge ${product.stock <= 10 ? "low" : ""}" style="margin-bottom:0;">
                                <i class="fa-solid fa-circle" style="font-size:8px;"></i> ${product.stock > 10 ? "In Stock" : "Low Stock: " + product.stock + " left"}
                            </span>
                        </div>

                        <div class="detail-rating">
                            <span class="star"><i class="fa-solid fa-star"></i></span>
                            <strong>${product.rating}</strong>
                            <span>(${product.reviews} Reviews)</span>
                        </div>
                        
                        <div style="margin: 20px 0; display: flex; align-items: center; gap: 15px;">
                            <span class="detail-price">₹${product.price.toLocaleString("en-IN")}</span>
                            ${product.oldPrice ? `<span class="detail-old-price" style="font-size:16px;">₹${product.oldPrice.toLocaleString("en-IN")}</span>` : ""}
                        </div>

                        <p class="detail-description" style="font-size: 15px;">${product.description}</p>
                        
                        <div class="product-options">
                            <span class="option-title">Plant Size</span>
                            <div class="option-group">
                                <button class="option-pill size-opt ${product.size === "Small" ? "active" : ""}" onclick="toggleOption(this, 'size-opt')">Small</button>
                                <button class="option-pill size-opt ${product.size === "Medium" ? "active" : ""}" onclick="toggleOption(this, 'size-opt')">Medium</button>
                                <button class="option-pill size-opt ${product.size === "Large" ? "active" : ""}" onclick="toggleOption(this, 'size-opt')">Large</button>
                            </div>

                            <span class="option-title">Pot Material</span>
                            <div class="option-group">
                                <button class="option-pill pot-opt active" onclick="toggleOption(this, 'pot-opt')">Nursery Pot</button>
                                <button class="option-pill pot-opt" onclick="toggleOption(this, 'pot-opt')">Ceramic (+₹299)</button>
                                <button class="option-pill pot-opt" onclick="toggleOption(this, 'pot-opt')">Metal (+₹399)</button>
                            </div>

                            <span class="option-title">Pot Color</span>
                            <div class="option-group">
                                <div class="color-swatch clr-opt active" style="background:#cd7756;" onclick="toggleOption(this, 'clr-opt')" title="Terracotta"></div>
                                <div class="color-swatch clr-opt" style="background:#f5f5f5;" onclick="toggleOption(this, 'clr-opt')" title="White"></div>
                                <div class="color-swatch clr-opt" style="background:#2c2c2c;" onclick="toggleOption(this, 'clr-opt')" title="Black"></div>
                                <div class="color-swatch clr-opt" style="background:#829e84;" onclick="toggleOption(this, 'clr-opt')" title="Sage"></div>
                            </div>
                        </div>

                        <div class="detail-actions" style="margin-top: 30px;">
                            <div class="quantity">
                                <button type="button" onclick="detailPageQuantity(-1)"><i class="fa-solid fa-minus"></i></button>
                                <span id="pageDetailQuantity">1</span>
                                <button type="button" onclick="detailPageQuantity(1)"><i class="fa-solid fa-plus"></i></button>
                            </div>
                            <button type="button" class="btn btn-primary btn-compact" onclick="detailPageAdd(${product.id})">
                                Add to Cart
                            </button>
                            <button type="button" class="btn btn-earth btn-compact" onclick="buyNow(${product.id})">
                                Buy Now
                            </button>
                            <button type="button" class="btn icon-btn" onclick="toggleWishlist(${product.id})">
                                <i class="${wishlist.includes(product.id) ? "fa-solid" : "fa-regular"} fa-heart" style="${wishlist.includes(product.id) ? "color:#d14f67" : ""}"></i>
                            </button>
                        </div>
                    </div>
                </div>

                <div class="detail-tabs">
                    <button class="detail-tab-btn active" onclick="switchDetailTab('tab-desc')">Description</button>
                    <button class="detail-tab-btn" onclick="switchDetailTab('tab-info')">Additional Information</button>
                    <button class="detail-tab-btn" onclick="switchDetailTab('tab-reviews')">Reviews (${product.reviews})</button>
                </div>

                <div id="tab-desc" class="detail-tab-content active">
                    <div style="max-width: 800px; margin: 0 auto; text-align: center;">
                        <h3 style="font-size: 20px; font-weight: 900; color: var(--green-950); margin-bottom: 15px;">About ${product.name}</h3>
                        <p style="color: var(--text); line-height: 1.8; margin-bottom: 25px;">${product.description} Bring nature indoors and elevate your space with this premium quality plant. Known for its aesthetic appeal and air-purifying qualities, it is the perfect addition to any room. We ensure that every plant is hand-selected and carefully packaged so it arrives at your doorstep healthy and beautiful.</p>
                        
                        <h4 style="font-size: 16px; font-weight: 900; color: var(--green-950); margin-bottom: 15px;">Care Instructions</h4>
                        <div class="care-grid">
                            <div class="care-card">
                                <div class="care-icon"><i class="fa-solid fa-sun"></i></div>
                                <strong>Light</strong>
                                <span>${product.care.light}</span>
                            </div>
                            <div class="care-card">
                                <div class="care-icon"><i class="fa-solid fa-droplet"></i></div>
                                <strong>Water</strong>
                                <span>${product.care.water}</span>
                            </div>
                            <div class="care-card">
                                <div class="care-icon"><i class="fa-solid fa-paw"></i></div>
                                <strong>Pet Safety</strong>
                                <span>${product.care.pet}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="tab-info" class="detail-tab-content">
                    <table class="spec-table">
                        <tbody>
                            <tr><th>Plant Type</th><td>${product.type}</td></tr>
                            <tr><th>Category</th><td>${product.category}</td></tr>
                            <tr><th>Size Category</th><td>${product.size}</td></tr>
                            <tr><th>Light Requirements</th><td>${product.care.light}</td></tr>
                            <tr><th>Watering Needs</th><td>${product.care.water}</td></tr>
                            <tr><th>Pet Toxicity</th><td>${product.care.pet}</td></tr>
                            <tr><th>Growth Rate</th><td>Moderate</td></tr>
                            <tr><th>Pot Material</th><td>Nursery Pot (Upgradable)</td></tr>
                        </tbody>
                    </table>
                </div>

                <div id="tab-reviews" class="detail-tab-content">
                    <div class="rating-summary">
                        <div class="rating-huge">${product.rating}</div>
                        <div>
                            <div class="star" style="font-size: 18px; color: #efb434; margin-bottom:5px;">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star-half-stroke"></i>
                            </div>
                            <p style="color:var(--muted); font-size:14px;">Based on ${product.reviews} reviews</p>
                        </div>
                        <div style="flex:1; text-align: right;">
                            <button class="btn btn-secondary" onclick="showToast('Review submitted successfully!')">Write a Review</button>
                        </div>
                    </div>
                    
                    <div class="review-list">
                        ${reviews
                          .map(
                            (rev) => `
                            <div class="review-card">
                                <div class="review-head">
                                    <div class="reviewer-avatar">${rev.name.charAt(0)}</div>
                                    <div class="review-meta">
                                        <div class="reviewer-name">
                                            ${rev.name} <i class="fa-solid fa-circle-check verified-badge"></i>
                                        </div>
                                        <div class="review-date">${rev.date}</div>
                                    </div>
                                    <div class="star" style="margin-left: auto; color: #efb434; font-size: 12px;">
                                        ${'<i class="fa-solid fa-star"></i>'.repeat(rev.rating)}
                                    </div>
                                </div>
                                <p class="review-text">${rev.text}</p>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
            </div>

            <div class="section container" style="margin-top:40px; padding-top:40px; border-top: 1px solid var(--border);">
                <div class="section-head text-center">
                    <h2 class="section-title">Related Products</h2>
                </div>
                <div class="product-grid">
                    ${related.map((p) => productCardHTML(p)).join("")}
                </div>
            </div>
        </div>
    `;
  window.scrollTo(0, 0);
}

function detailPageQuantity(change) {
  detailQuantity += change;
  if (detailQuantity < 1) detailQuantity = 1;

  if (selectedProduct && detailQuantity > selectedProduct.stock) {
    detailQuantity = selectedProduct.stock;
  }

  const el = document.getElementById("pageDetailQuantity");
  if (el) el.textContent = detailQuantity;
}

function detailPageAdd(id) {
  addToCart(id, detailQuantity);
}

/* =========================================================
   CHECKOUT PAGE
   ========================================================= */

function renderCheckoutContent() {
  const app = document.getElementById("app");

  if (!cart.length) {
    window.location.href = "cart.html";
    return;
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 999 ? 0 : 79;
  const total = subtotal + shipping;

  app.innerHTML = `
        <div class="page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow">GreenNest Checkout</span>
                    <h1>Complete your order</h1>
                    <p>Enter your delivery details and select your preferred payment method.</p>
                </div>
            </section>

            <div class="container checkout-layout">

                <form class="form-card" onsubmit="placeOrder(event)">

                    <h2>Shipping Information</h2>

                    <div class="form-grid">
                        <div class="form-group"><label>First Name</label><input required name="firstName" placeholder="Pragalya"></div>
                        <div class="form-group"><label>Last Name</label><input required name="lastName" placeholder="J.V"></div>
                        <div class="form-group full"><label>Email Address</label><input required type="email" name="email" placeholder="you@example.com"></div>
                        <div class="form-group full"><label>Phone Number</label><input required type="tel" name="phone" pattern="[0-9]{10}" placeholder="10 digit mobile number"></div>
                        <div class="form-group full"><label>Address</label><textarea required name="address" placeholder="House number, street, area"></textarea></div>
                        <div class="form-group"><label>City</label><input required name="city" placeholder="Chennai"></div>
                        <div class="form-group">
                            <label>State</label>
                            <select required name="state">
                                <option value="">Select State</option>
                                <option>Tamil Nadu</option>
                                <option>Kerala</option>
                                <option>Karnataka</option>
                                <option>Andhra Pradesh</option>
                                <option>Telangana</option>
                                <option>Maharashtra</option>
                                <option>Delhi</option>
                            </select>
                        </div>
                        <div class="form-group"><label>PIN Code</label><input required name="pin" pattern="[0-9]{6}" placeholder="600001"></div>
                    </div>

                    <h2 style="margin-top:35px">Payment Method</h2>

                    <div class="payment-options">
                        <label class="payment-option">
                            <input type="radio" name="payment" value="cod" checked>
                            <div><strong>Cash on Delivery</strong><span>Pay when your plants arrive</span></div>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="upi">
                            <div><strong>UPI</strong><span>Payment UI only for demo</span></div>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="card">
                            <div><strong>Credit / Debit Card</strong><span>Payment UI only for demo</span></div>
                        </label>
                    </div>

                    <div style="text-align:center;margin-top:22px">
                        <button class="btn btn-primary" style="min-width:220px" type="submit">
                            Place Order • ₹${total.toLocaleString("en-IN")}
                        </button>
                    </div>

                </form>

                <aside class="order-card">

                    <h2>Order Summary</h2>

                    <div class="order-items">
                        ${cart
                          .map(
                            (item) => `
                            <div class="order-item">
                                <div class="order-item-image"><img src="${item.image}" alt="${item.name}" onerror="imageFallback(this)"></div>
                                <div class="order-item-info"><strong>${item.name}</strong><span>Qty: ${item.quantity}</span></div>
                                <div class="order-item-price">₹${(item.price * item.quantity).toLocaleString("en-IN")}</div>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>

                    <div class="summary-row"><span>Subtotal</span><strong>₹${subtotal.toLocaleString("en-IN")}</strong></div>
                    <div class="summary-row"><span>Delivery</span><strong>${shipping === 0 ? "FREE" : "₹" + shipping}</strong></div>
                    <div class="summary-total"><span>Total</span><strong>₹${total.toLocaleString("en-IN")}</strong></div>

                </aside>

            </div>

        </div>
    `;
}

async function placeOrder(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const customer = formData.get("firstName");
  const token = localStorage.getItem("greennest-user-token");
  let orderNumber = "GN" + Date.now().toString().slice(-8);

  if (token) {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/customer/orders", {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const orderData = await res.json();
        orderNumber = `GN${orderData.id}`;
        cart = [];
        saveState();
        
        document.getElementById("app").innerHTML = `
            <div class="success-screen page-view">
                <div class="success-icon"><i class="fa-solid fa-check" aria-hidden="true"></i></div>
                <h1>Order Confirmed!</h1>
                <p>Thank you, ${customer || "plant lover"}. Your GreenNest order has been successfully placed.</p>
                <p>Order ID: <strong>${orderNumber}</strong></p>
                <button class="btn btn-primary" onclick="location.href='index.html'">Continue Shopping</button>
            </div>
        `;
        showToast("Your GreenNest order has been placed!");
        return;
      } else {
        const errData = await res.json();
        showToast(errData.detail || "Failed to place order.", "error");
        return;
      }
    } catch (err) {
      console.error(err);
      showToast("Error connecting to server.", "error");
      return;
    }
  }

  // Fallback if not logged in
  cart = [];
  saveState();

  document.getElementById("app").innerHTML = `
        <div class="success-screen page-view">
            <div class="success-icon"><i class="fa-solid fa-check" aria-hidden="true"></i></div>
            <h1>Order Confirmed!</h1>
            <p>Thank you, ${customer || "plant lover"}. Your GreenNest order has been successfully placed.</p>
            <p>Order ID: <strong>${orderNumber}</strong></p>
            <button class="btn btn-primary" onclick="location.href='index.html'">Continue Shopping</button>
        </div>
    `;

  showToast("Your GreenNest order has been placed!");
}

/* =========================================================
   SEARCH PAGE (search.html?q=...)
   ========================================================= */

function renderSearchContent() {
  const query = getQueryParam("q") || "";
  shopState.search = query;

  const result = getFilteredProductsForSearch(query);
  const app = document.getElementById("app");

  app.innerHTML = `
        <div class="page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow">Search</span>
                    <h1>Search Results</h1>
                    <p>${query ? `Showing results for "${escapeHTML(query)}"` : "Search our complete plant collection."}</p>
                </div>
            </section>

            <section class="container" style="padding:50px 0 90px">
                ${
                  result.length
                    ? `<div class="product-grid">${result.map(productCardHTML).join("")}</div>`
                    : `
                    <div class="no-results">
                        <div class="no-results-icon"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></div>
                        <h2>No results found</h2>
                        <p>We couldn't find any plants matching your search.</p>
                        <button class="btn btn-primary" onclick="location.href='shop.html'">Browse All Plants</button>
                    </div>
                    `
                }
            </section>

        </div>
    `;
}

function getFilteredProductsForSearch(query) {
  const search = query.trim().toLowerCase();
  if (!search) return [...products].sort((a, b) => b.popularity - a.popularity);

  return products.filter((product) =>
    (product.name + " " + product.category + " " + product.type)
      .toLowerCase()
      .includes(search),
  );
}

/* =========================================================
   ABOUT PAGE
   ========================================================= */

function renderAboutContent() {
  const app = document.getElementById("app");
  app.innerHTML = `
        <div class="page-view">
            <div class="page-hero">
                <div class="container page-hero-inner">
                    <div class="breadcrumb">
                        <a href="index.html">Home</a> &nbsp;/&nbsp; About Us
                    </div>
                    <h1>Our Story</h1>
                </div>
            </div>

            <div class="section container">
                <div class="home-about-grid">
                    <div class="home-about-text">
                        <span class="eyebrow">ABOUT GREENNEST</span>
                        <h2 class="section-title">Rooted in Nature, Grown with Love.</h2>
                        <p class="section-description">We started GreenNest with a simple belief: everyone deserves a touch of nature in their everyday lives. What began as a small nursery has blossomed into a community of plant lovers. We handpick every plant, ensuring you receive only the healthiest and most beautiful greenery for your home.</p>
                        <p class="section-description" style="margin-top:15px">Our curated selection of plants, premium planters, and expert advice makes plant parenting easy and joyful.</p>
                        <div class="home-stats">
                            <div class="h-stat"><h4>20+</h4><p>Categories</p></div>
                            <div class="h-stat"><h4>6000+</h4><p>Products</p></div>
                            <div class="h-stat"><h4>99%</h4><p>Satisfied Clients</p></div>
                        </div>
                    </div>
                    <div class="home-about-img about-img-compact">
                        <img src="images/image20.jpg" alt="GreenNest Nursery">
                    </div>
                </div>
            </div>

            <div class="vm-section">
                <div class="container vm-grid">
                    <div class="vm-card">
                        <div class="vm-icon"><i class="fa-solid fa-eye"></i></div>
                        <h3 style="font-size: 22px; font-weight: 900; color: var(--green-950); margin-bottom:15px;">Our Vision</h3>
                        <p style="color: var(--muted); line-height: 1.6;">To make the world greener, one room at a time. We envision a future where every home and workspace is enriched by the presence of nature, fostering well-being and environmental awareness.</p>
                    </div>
                    <div class="vm-card">
                        <div class="vm-icon"><i class="fa-solid fa-bullseye"></i></div>
                        <h3 style="font-size: 22px; font-weight: 900; color: var(--green-950); margin-bottom:15px;">Our Mission</h3>
                        <p style="color: var(--muted); line-height: 1.6;">To provide premium, sustainably sourced plants and gardening essentials, paired with expert guidance, to empower people of all experience levels to cultivate their own beautiful green spaces.</p>
                    </div>
                </div>
            </div>

            <div class="section container" style="margin-top: 60px;">
                <div class="text-center">
                    <span class="eyebrow">BENEFITS</span>
                    <h2 class="section-title">Why Choose Us</h2>
                </div>
                <div class="trust-grid-full">
                    <div class="trust-card">
                        <i class="fa-solid fa-leaf"></i>
                        <h4>Healthy Plants</h4>
                        <p>Hand-inspected before dispatch</p>
                    </div>
                    <div class="trust-card">
                        <i class="fa-solid fa-award"></i>
                        <h4>Quality Products</h4>
                        <p>Premium pots & accessories</p>
                    </div>
                    <div class="trust-card">
                        <i class="fa-solid fa-box-open"></i>
                        <h4>Secure Packaging</h4>
                        <p>Specially designed to protect plants</p>
                    </div>
                    <div class="trust-card">
                        <i class="fa-solid fa-truck-fast"></i>
                        <h4>Fast Delivery</h4>
                        <p>Reliable shipping across the country</p>
                    </div>
                    <div class="trust-card">
                        <i class="fa-solid fa-user-doctor"></i>
                        <h4>Expert Care</h4>
                        <p>Free lifetime plant care support</p>
                    </div>
                    <div class="trust-card">
                        <i class="fa-solid fa-rotate-left"></i>
                        <h4>Easy Returns</h4>
                        <p>7-day guarantee for damaged items</p>
                    </div>
                </div>
            </div>

            <div class="about-cta-banner" style="margin-top: 60px;">
                <div class="container text-center" style="display:flex; flex-direction:column; align-items:center; gap:20px;">
                    <h2 style="color:white; font-size:32px; font-weight:950;">Ready to Start Your Plant Journey?</h2>
                    <p style="color:#dcefd5; font-size:16px;">Explore our collection of beautiful plants and accessories.</p>
                    <a href="shop.html" class="btn btn-primary" style="background:white; color:var(--green-900);">Shop Now <i class="fa-solid fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    `;
  window.scrollTo(0, 0);
}

/* =========================================================
   CONTACT PAGE
   ========================================================= */

function renderContactContent() {
  const app = document.getElementById("app");

  app.innerHTML = `
        <div class="contact-page page-view">

            <section class="page-hero">
                <div class="container page-hero-inner">
                    <span class="eyebrow"><i class="fa-solid fa-headset" aria-hidden="true"></i> Contact GreenNest</span>
                    <h1>Let's talk plants.</h1>
                    <p>Have questions about plant care, orders, or custom requests? Our plant experts are here to help.</p>
                </div>
            </section>

            <div class="container contact-layout">

                <div class="contact-form-card">

                    <h2>Send us a message</h2>
                    <p class="contact-form-sub">We usually reply within one business day.</p>

                    <form class="auth-form" onsubmit="submitContact(event)">
                        <div class="form-grid">
                            <div class="form-group"><label>Name</label><input required placeholder="Your name"></div>
                            <div class="form-group"><label>Email</label><input required type="email" placeholder="you@example.com"></div>
                            <div class="form-group full">
                                <label>Subject</label>
                                <select required>
                                    <option value="">Select a subject</option>
                                    <option>Product Question</option>
                                    <option>Order Support</option>
                                    <option>Plant Care Advice</option>
                                    <option>Partnership & Bulk Orders</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div class="form-group full"><label>Message</label><textarea required placeholder="Write your message..."></textarea></div>
                        </div>

                        <div class="contact-form-actions">
                            <button class="contact-submit-btn" type="submit">
                                Send Message <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
                            </button>
                        </div>
                    </form>

                </div>

                <div class="contact-info-col">

                    <div class="contact-info-card">
                        <div class="contact-info-icon"><i class="fa-solid fa-location-dot" aria-hidden="true"></i></div>
                        <div>
                            <h3>Store Location</h3>
                            <p>14 Greenway Avenue, Nungambakkam, Chennai 600034</p>
                        </div>
                    </div>

                    <div class="contact-info-card">
                        <div class="contact-info-icon"><i class="fa-solid fa-phone" aria-hidden="true"></i></div>
                        <div>
                            <h3>Phone Support</h3>
                            <p>+91 90000 00000</p>
                        </div>
                    </div>

                    <div class="contact-info-card">
                        <div class="contact-info-icon"><i class="fa-solid fa-clock" aria-hidden="true"></i></div>
                        <div>
                            <h3>Business Hours</h3>
                            <p>Mon – Sat: 9:00 AM – 8:00 PM<br>Sun: 10:00 AM – 5:00 PM</p>
                        </div>
                    </div>

                    <div class="contact-info-card">
                        <div class="contact-info-icon"><i class="fa-solid fa-share-nodes" aria-hidden="true"></i></div>
                        <div>
                            <h3>Follow Us</h3>
                            <div class="contact-socials">
                                <a class="social" href="#" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
                                <a class="social" href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
                                <a class="social" href="#" aria-label="X"><i class="fa-brands fa-x-twitter" aria-hidden="true"></i></a>
                                <a class="social" href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>
                            </div>
                        </div>
                    </div>

                    <div class="whatsapp-box">
                        <a class="whatsapp-btn" href="https://wa.me/919000000000" target="_blank" rel="noopener">
                            <i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Chat on WhatsApp
                        </a>
                    </div>

                </div>

            </div>

        </div>
    `;
}

function submitContact(event) {
  event.preventDefault();
  showToast("Thank you! Your message has been sent.");
  event.target.reset();
}

/* =========================================================
   NEWSLETTER
   ========================================================= */

function subscribeNewsletter(event) {
  event.preventDefault();
  const input = event.target.querySelector("input");
  showToast(`Thanks! ${input.value} is now subscribed.`);
  event.target.reset();
}

/* =========================================================
   LOGIN PAGE (login / sign up / forgot password toggled in one page)
   ========================================================= */

function renderLoginContent(view) {
  const app = document.getElementById("app");
  const activeView = view || "login";

  if (activeView === "signup") {
    app.innerHTML = `
            <div class="auth-wrapper page-view">
                <div class="auth-card">
                    <div class="auth-logo"><i class="fa-solid fa-seedling" aria-hidden="true"></i></div>
                    <h1>Create your account</h1>
                    <p>Join the GreenNest plant community.</p>

                    <form class="auth-form" onsubmit="signupUser(event)">
                        <div class="form-group"><label>Full Name</label><input required placeholder="Your name"></div>
                        <div class="form-group"><label>Email</label><input type="email" required placeholder="you@example.com"></div>
                        <div class="form-group"><label>Password</label><input type="password" required minlength="6" placeholder="Minimum 6 characters"></div>
                        <div class="form-group"><label>Confirm Password</label><input type="password" required minlength="6" placeholder="Repeat password"></div>
                        <button class="btn btn-primary" type="submit">Create Account</button>
                    </form>

                    <div class="auth-extra">
                        Already have an account?
                        <a href="javascript:void(0)" onclick="renderLoginContent('login')">Login</a>
                    </div>
                </div>
            </div>
        `;
    return;
  }

  if (activeView === "forgot") {
    app.innerHTML = `
            <div class="auth-wrapper page-view">
                <div class="auth-card">
                    <div class="auth-logo"><i class="fa-solid fa-key" aria-hidden="true"></i></div>
                    <h1>Reset your password</h1>
                    <p>Enter your email and we'll send password reset instructions.</p>

                    <form class="auth-form" onsubmit="resetPassword(event)">
                        <div class="form-group"><label>Email Address</label><input type="email" required placeholder="you@example.com"></div>
                        <button class="btn btn-primary" type="submit">Send Reset Link</button>
                    </form>

                    <div class="auth-extra">
                        <a href="javascript:void(0)" onclick="renderLoginContent('login')">← Back to Login</a>
                    </div>
                </div>
            </div>
        `;
    return;
  }

  app.innerHTML = `
        <div class="auth-wrapper page-view">
            <div class="auth-card">
                <div class="auth-logo"><i class="fa-solid fa-leaf" aria-hidden="true"></i></div>
                <h1>Welcome back</h1>
                <p>Sign in to manage your GreenNest account.</p>

                <form class="auth-form" onsubmit="loginUser(event)">
                    <div class="form-group"><label>Email</label><input type="email" required placeholder="you@example.com"></div>
                    <div class="form-group"><label>Password</label><input type="password" required minlength="6" placeholder="••••••••"></div>
                    <button class="btn btn-primary" type="submit">Login</button>
                </form>

                <div class="auth-extra">
                    <a href="javascript:void(0)" onclick="renderLoginContent('forgot')">Forgot Password?</a>
                    <br><br>
                    Don't have an account?
                    <a href="javascript:void(0)" onclick="renderLoginContent('signup')">Create one</a>
                </div>
            </div>
        </div>
    `;
}

const API_URL = "http://127.0.0.1:8000/api";

async function loginUser(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem("greennest-user-token", data.access_token);
      localStorage.setItem("greennest-user", "logged-in");
      showToast("Login successful!");
      window.location.href = "index.html";
      return;
    } else {
      const data = await res.json();
      showToast(data.detail || "Login failed");
      return;
    }
  } catch (err) {
    console.warn("Server offline, logging in locally...");
  }

  // Fallback local login if backend server is offline
  localStorage.setItem("greennest-user", "logged-in");
  showToast("Login successful!");
  window.location.href = "index.html";
}

async function signupUser(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('input[type="text"]').value;
  const email = form.querySelector('input[type="email"]').value;
  const password = form.querySelector('input[type="password"]').value;

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ full_name: name, email, password })
    });
    
    if (res.ok) {
      showToast("Account created successfully! Please log in.");
      renderLoginContent('login');
    } else {
      const data = await res.json();
      showToast(data.detail || "Signup failed");
    }
  } catch (err) {
    showToast("Error connecting to server");
  }
}

function resetPassword(event) {
  event.preventDefault();
  showToast("Password reset instructions sent!");
  renderLoginContent("login");
}

/* =========================================================
   TOAST
   ========================================================= */

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => {
      toast.remove();
    }, 250);
  }, 3000);
}

/* =========================================================
   IMAGE FALLBACK
   ========================================================= */

function imageFallback(image) {
  image.onerror = null;
  image.src =
    "https://images.unsplash.com/photo-1520412099551-62b6bafeb7bb?auto=format&fit=crop&w=900&q=80";
}

/* =========================================================
   HTML ESCAPE
   ========================================================= */

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function syncCartFromBackend() {
  const token = localStorage.getItem("greennest-user-token");
  if (!token) return;
  try {
    const res = await fetch("http://127.0.0.1:8000/api/customer/cart", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      cart = data.map(item => ({
        id: item.product.id,
        backendCartItemId: item.id,
        name: item.product.name,
        price: item.product.price,
        oldPrice: item.product.old_price,
        stock: item.product.stock,
        image: `http://127.0.0.1:8000/${item.product.image_url}`,
        quantity: item.quantity
      }));
      localStorage.setItem("greennest-cart", JSON.stringify(cart));
    }
  } catch (err) {
    console.error("Cart sync failed:", err);
  }
}

async function syncWishlistFromBackend() {
  const token = localStorage.getItem("greennest-user-token");
  if (!token) return;
  try {
    const res = await fetch("http://127.0.0.1:8000/api/customer/wishlist", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      wishlist = data.map(item => item.product.id);
      localStorage.setItem("greennest-wishlist", JSON.stringify(wishlist));
    }
  } catch (err) {
    console.error("Wishlist sync failed:", err);
  }
}

/* =========================================================
   INITIALIZE
   ========================================================= */

document.addEventListener("DOMContentLoaded", async () => {
  const isLoggedIn = localStorage.getItem("greennest-user") === "logged-in";
  const page = currentPage();

  if (!isLoggedIn && page !== "login") {
    window.location.href = "login.html";
    return;
  }

  if (isLoggedIn && page === "login") {
    window.location.href = "index.html";
    return;
  }

  // --- API INTEGRATION ---
  try {
    const res = await fetch("http://127.0.0.1:8000/api/products");
    if (res.ok) {
        const backendProducts = await res.json();
        if (backendProducts.length > 0) {
            products = backendProducts.map(p => ({
                id: p.id,
                name: p.name,
                category: p.category ? p.category.name : "Indoor",
                type: "Plant",
                light: "Medium Light",
                size: "Medium",
                price: p.price,
                oldPrice: p.old_price,
                rating: 5.0,
                reviews: 0,
                popularity: 100,
                newest: true,
                stock: p.stock,
                image: `http://127.0.0.1:8000/${p.image_url}`,
                description: p.description || "",
                care: { light: "Medium light", water: "Weekly", pet: "Safe" }
            }));
        }
    }
  } catch (err) {
      console.warn("Could not load products from backend. Using local defaults.");
  }

  if (isLoggedIn) {
    await syncCartFromBackend();
    await syncWishlistFromBackend();
  }

  renderCurrentPage();
  updateHeaderCounts();

  // Desktop Nav Login -> Logout
  const desktopLogin = document.querySelector('.nav-actions a[href="login.html"]');
  if (desktopLogin) {
    desktopLogin.style.width = "auto";
    desktopLogin.style.padding = "0 12px";
    desktopLogin.style.borderRadius = "20px";
    desktopLogin.style.gap = "6px";
    
    if (isLoggedIn) {
      desktopLogin.href = "javascript:void(0)";
      desktopLogin.setAttribute("aria-label", "Logout");
      desktopLogin.innerHTML = '<i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i> Logout';
      desktopLogin.onclick = function() {
        localStorage.removeItem("greennest-user");
        localStorage.removeItem("greennest-user-token");
        localStorage.removeItem("greennest-cart");
        localStorage.removeItem("greennest-wishlist");
        window.location.href = "login.html";
      };
    } else {
      desktopLogin.setAttribute("aria-label", "Login");
      desktopLogin.innerHTML = '<i class="fa-regular fa-user" aria-hidden="true"></i> Login';
    }
  }

  // Mobile Nav Login -> Logout
  const mobileLogin = document.querySelector('.mobile-menu a[href="login.html"]');
  if (mobileLogin) {
    if (isLoggedIn) {
      mobileLogin.href = "javascript:void(0)";
      mobileLogin.innerHTML = '<i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i> Logout';
      mobileLogin.onclick = function() {
        localStorage.removeItem("greennest-user");
        localStorage.removeItem("greennest-user-token");
        localStorage.removeItem("greennest-cart");
        localStorage.removeItem("greennest-wishlist");
        window.location.href = "login.html";
      };
    }
  }

  // --- Inject Admin Button into Customer Navbar ---
  const navLinks = document.querySelector(".nav-links");
  if (navLinks && !navLinks.querySelector('a[href="admin.html"]')) {
    const adminLink = document.createElement("a");
    adminLink.href = "admin.html";
    adminLink.className = "nav-link";
    adminLink.textContent = "Admin";
    navLinks.appendChild(adminLink);
  }

  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileMenu && !mobileMenu.querySelector('a[href="admin.html"]')) {
    const adminMobileLink = document.createElement("a");
    adminMobileLink.href = "admin.html";
    adminMobileLink.innerHTML = '<i class="fa-solid fa-lock" aria-hidden="true"></i> Admin';
    mobileMenu.appendChild(adminMobileLink);
  }
});

/* =========================================================
   KEYBOARD ACCESSIBILITY
   ========================================================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProductModal();
    closeFilterDrawer();

    const menu = document.getElementById("mobileMenu");
    if (menu) menu.classList.remove("open");

    document.body.classList.remove("no-scroll");
  }
});

// =========================================================
// COMMERCIAL UPGRADE: UI HELPERS
// =========================================================

window.switchDetailTab = function (tabId) {
  document
    .querySelectorAll(".detail-tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document
    .querySelectorAll(".detail-tab-content")
    .forEach((content) => content.classList.remove("active"));
  document
    .querySelector("[onclick=\"switchDetailTab('" + tabId + "')\"]")
    .classList.add("active");
  document.getElementById(tabId).classList.add("active");
};

window.updateMainImage = function (src, element) {
  document.getElementById("mainDetailImage").src = src;
  document
    .querySelectorAll(".thumb-item")
    .forEach((thumb) => thumb.classList.remove("active"));
  if (element) element.classList.add("active");
};

window.toggleOption = function (element, groupClass) {
  document
    .querySelectorAll("." + groupClass)
    .forEach((el) => el.classList.remove("active"));
  element.classList.add("active");
};
