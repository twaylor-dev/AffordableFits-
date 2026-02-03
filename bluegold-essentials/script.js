let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

function loadCart() {
  let cartList = document.getElementById("cart");
  let total = 0;

  cartList.innerHTML = "";

  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - KES ${item.price}`;
    cartList.appendChild(li);
    total += item.price;
  });

  document.getElementById("total").textContent =
    `Total: KES ${total}`;
}

function checkout() {
  alert("Redirecting to M-Pesa payment (backend needed)");
}

if (document.getElementById("cart")) {
  loadCart();
}
