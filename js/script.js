const data= {
  "component": "ProductCatalog",
  "metadata": {
    "total": 6,
    "currency": "USD",
    "lastUpdated": "2025-06-10T10:00:00Z" 
  },
  "products": [
    {
      "id": "p001",
      "title": "Wireless Headphones",
      "description": "Noise-cancelling over-ear headphones with 40 hours battery life and rich audio clarity.",
      "price": 89.99,
      "discount": 10,
      "finalPrice": 80.99,
      "image": "https://example.com/images/headphones.jpg",
      "rating": 4.5,
      "reviews": 1342,
      "inStock": true,
      "stockQuantity": 57,
      "categories": ["Audio", "Electronics"],
      "tags": ["wireless", "noise-cancelling", "over-ear"],
      "specs": {
        "batteryLife": "40h",
        "bluetoothVersion": "5.2",
        "weight": "240g"
      }
    },
    {
      "id": "p002",
      "title": "Smartwatch Pro X",
      "description": "Advanced smartwatch with ECG, sleep tracking, and AMOLED display.",
      "price": 199.99,
      "discount": 15,
      "finalPrice": 169.99,
      "image": "https://example.com/images/smartwatch-prox.jpg",
      "rating": 4.2,
      "reviews": 856,
      "inStock": false,
      "stockQuantity": 0,
      "categories": ["Wearables", "Fitness"],
      "tags": ["smartwatch", "fitness", "ECG"],
      "specs": {
        "screenSize": "1.65\"",
        "waterResistance": "5ATM",
        "batteryLife": "10 days"
      }
    },
    {
      "id": "p003",
      "title": "Bluetooth Speaker Mini",
      "description": "Portable mini speaker with loud bass, IPX7 waterproof, and 12-hour playtime.",
      "price": 49.99,
      "discount": 5,
      "finalPrice": 47.49,
      "image": "https://example.com/images/speaker-mini.jpg",
      "rating": 4.7,
      "reviews": 2941,
      "inStock": true,
      "stockQuantity": 120,
      "categories": ["Audio", "Portable"],
      "tags": ["bluetooth", "portable", "waterproof"],
      "specs": {
        "batteryLife": "12h",
        "waterproof": true,
        "connectivity": "Bluetooth 5.0"
      }
    },
    {
      "id": "p004",
      "title": "4K Ultra Action Camera",
      "description": "Waterproof 4K action cam with wide-angle lens and image stabilization.",
      "price": 119.95,
      "discount": 20,
      "finalPrice": 95.96,
      "image": "https://example.com/images/4k-camera.jpg",
      "rating": 4.3,
      "reviews": 689,
      "inStock": true,
      "stockQuantity": 34,
      "categories": ["Cameras", "Outdoor"],
      "tags": ["4K", "action", "waterproof"],
      "specs": {
        "videoResolution": "4K/60fps",
        "waterproofDepth": "30m",
        "storage": "up to 128GB microSD"
      }
    },
    {
      "id": "p005",
      "title": "Ergonomic Office Chair",
      "description": "Adjustable ergonomic office chair with lumbar support and breathable mesh.",
      "price": 159.99,
      "discount": 0,
      "finalPrice": 159.99,
      "image": "https://example.com/images/office-chair.jpg",
      "rating": 4.6,
      "reviews": 431,
      "inStock": true,
      "stockQuantity": 22,
      "categories": ["Furniture", "Office"],
      "tags": ["ergonomic", "chair", "mesh"],
      "specs": {
        "material": "Mesh + Foam",
        "adjustableHeight": true,
        "maxLoad": "250 lbs"
      }
    },
    {
      "id": "p006",
      "title": "Gaming Laptop GX15",
      "description": "High-performance gaming laptop with NVIDIA RTX 4070, 16GB RAM, and 1TB SSD.",
      "price": 1499.99,
      "discount": 12,
      "finalPrice": 1319.99,
      "image": "https://example.com/images/gaming-laptop.jpg",
      "rating": 4.8,
      "reviews": 213,
      "inStock": true,
      "stockQuantity": 11,
      "categories": ["Computers", "Gaming"],
      "tags": ["gaming", "laptop", "RTX4070"],
      "specs": {
        "processor": "Intel i7 13th Gen",
        "graphics": "NVIDIA RTX 4070",
        "screen": "15.6\" 144Hz FHD"
      }
    }
  ]
};

const productList=document.getElementById("productList");
const searchInput=document.getElementById("searchbar");
const categoryFilter=document.getElementById("category");

const categories = new Set();

data.products.forEach(product => {
 product.categories.forEach(cat => categories.add(cat));
});

// Populate category dropdown
categories.forEach(cat => {
 const option = document.createElement('option');
 option.value = cat;
 option.textContent = cat;
 categoryFilter.appendChild(option);
});

function renderProducts(products) {
 productList.innerHTML = "";
 if (products.length === 0) {
   productList.innerHTML = "<p>No products found.</p>";
   return;
 }

  products.forEach(product => {
   const card = document.createElement('div');
   card.className = 'card';
   card.innerHTML = `
<img src="${product.image}" alt="${product.title}">
<div class="card-content">
<h3>${product.title}</h3>
<p>${product.description}</p>
<div class="price">Price: $${product.finalPrice.toFixed(2)}</div>
<div class="stock">${product.inStock ? "In Stock" : "Out of Stock"}</div>
<div class="rating">⭐ ${product.rating} (${product.reviews} reviews)</div>
</div>
   `;
   productList.appendChild(card);
 });
}
function filterProducts() {
 const searchTerm = searchInput.value.toLowerCase();
 const selectedCategory = categoryFilter.value;
 const filtered = data.products.filter(product => {
   const matchesSearch = product.title.toLowerCase().includes(searchTerm);
   const matchesCategory = selectedCategory === "All" || product.categories.includes(selectedCategory);
   return matchesSearch && matchesCategory;
 });
 renderProducts(filtered);
}
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
// Initial render
renderProducts(data.products);
