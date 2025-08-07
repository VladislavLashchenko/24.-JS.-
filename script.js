
const container = document.getElementById("product-container");

fetch("https://fakestoreapi.com/products?limit=20")
  .then(response => response.json())
  .then(products => {
    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.image}" alt="product image">
        <div class="title">${product.title}</div>
        <div class="price">$${product.price.toFixed(2)}</div>
        <div class="rating">${product.rating.rate} ⭐</div>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {
    container.innerHTML = "<p>Помилка завантаження товарів.</p>";
    console.error("Fetch error:", error);
  });
