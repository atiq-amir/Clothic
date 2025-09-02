document.addEventListener("DOMContentLoaded", function () {
  // Load from localStorage or create empty arrays
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const cartBadge = document.querySelector(".cart-count");
  const wishlistBadge = document.querySelector(".wishlist-count");

  const cartOffcanvas = document.querySelector("#cartOffcanvas .offcanvas-body");
  const wishlistOffcanvas = document.querySelector("#wishlistOffcanvas .offcanvas-body");

  // ---------- Update Cart Display ----------
  function updateCartDisplay() {
    cartBadge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

    if (cart.length === 0) {
      cartOffcanvas.innerHTML = `
        <div class="text-center">
          <i class="bi bi-cart fs-1 text-muted"></i>
          <p class="fw-bold text-muted">Your cart is empty</p>
        </div>`;
    } else {
      cartOffcanvas.innerHTML = `
        ${cart.map((item, index) => {
          let subtotal = item.price * item.qty;
          return `
            <div class="d-flex align-items-center mb-3 border-bottom pb-2">
              <img src="${item.image}" class="rounded me-2" style="width:60px; height:60px; object-fit:cover;">
              <div class="flex-grow-1">
                <p class="mb-0 fw-bold">${item.name}</p>
                <small>Price: PKR ${item.price.toLocaleString()} | Qty: ${item.qty}</small><br>
                <small class="text-muted">Subtotal: PKR ${subtotal.toLocaleString()}</small>
              </div>
              <div>
                <button class="btn btn-sm btn-danger remove-cart" data-index="${index}">Remove</button>
              </div>
            </div>
          `;
        }).join("")}
        
        <!-- Checkout Button -->
        <div class="text-center mt-3">
          <button class="btn btn-success w-100 checkout-btn">Proceed to Checkout</button>
        </div>
      `;
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // ---------- Update Wishlist Display ----------
  function updateWishlistDisplay() {
    wishlistBadge.textContent = wishlist.length;

    if (wishlist.length === 0) {
      wishlistOffcanvas.innerHTML = `
        <div class="text-center">
          <i class="bi bi-heart fs-1 text-muted"></i>
          <p class="fw-bold text-muted">Your wishlist is empty</p>
        </div>`;
    } else {
      wishlistOffcanvas.innerHTML = wishlist.map((item, index) => `
        <div class="d-flex align-items-center mb-3 border-bottom pb-2">
          <img src="${item.image}" class="rounded me-2" style="width:60px; height:60px; object-fit:cover;">
          <div class="flex-grow-1">
            <p class="mb-0 fw-bold">${item.name}</p>
            <small>PKR ${item.price.toLocaleString()}</small>
          </div>
          <div>
            <button class="btn btn-sm btn-primary move-to-cart" data-index="${index}">Add to Cart</button>
            <button class="btn btn-sm btn-danger remove-wishlist" data-index="${index}">Remove</button>
          </div>
        </div>
      `).join("");
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }

  // ---------- Add to Cart ----------
  document.querySelectorAll(".cart-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const name = card.querySelector(".card-text").textContent.trim();
      const rawPrice = card.querySelector(".fw-bold").textContent.replace("PKR", "").trim();
      const price = parseInt(rawPrice.replace(/,/g, ""), 10); // ✅ convert to number
      const image = card.querySelector(".product-img").src;

      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ name, price, image, qty: 1 });
      }
      updateCartDisplay();
    });
  });

  // ---------- Add to Wishlist ----------
  document.querySelectorAll(".wishlist-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const name = card.querySelector(".card-text").textContent.trim();
      const rawPrice = card.querySelector(".fw-bold").textContent.replace("PKR", "").trim();
      const price = parseInt(rawPrice.replace(/,/g, ""), 10); // ✅ convert to number
      const image = card.querySelector(".product-img").src;

      if (!wishlist.some(item => item.name === name)) {
        wishlist.push({ name, price, image });
      }
      updateWishlistDisplay();
    });
  });

  // ---------- Delegated Events ----------
  document.addEventListener("click", function (e) {
    if (e.target.classList.contains("remove-cart")) {
      cart.splice(e.target.dataset.index, 1);
      updateCartDisplay();
    }
    if (e.target.classList.contains("remove-wishlist")) {
      wishlist.splice(e.target.dataset.index, 1);
      updateWishlistDisplay();
    }
    if (e.target.classList.contains("move-to-cart")) {
      const index = e.target.dataset.index;
      const item = wishlist[index];
      const existing = cart.find(p => p.name === item.name);
      if (existing) {
        existing.qty++;
      } else {
        cart.push({ ...item, qty: 1 });
      }
      wishlist.splice(index, 1);
      updateCartDisplay();
      updateWishlistDisplay();
    }
    if (e.target.classList.contains("checkout-btn")) {
      window.location.href = "checkout.html";
    }
  });

  // ---------- Initialize on page load ----------
  updateCartDisplay();
  updateWishlistDisplay();
});

