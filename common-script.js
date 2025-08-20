(() => {
  // Load existing cart from localStorage or initialize empty
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Add product to cart by product data-code id
  function addToCart(id) {
    // Find product element with matching data-code attribute
    const productElement = document.querySelector(`.product[data-code="${id}"]`);
    if (!productElement) return;

    // Grab selected size and quantity
    const sizeSelect = productElement.querySelector(".size-select");
    const qtySelect = productElement.querySelector(".qty-select");
    const size = sizeSelect.value;
    const quantity = parseInt(qtySelect.value);

    // Determine price based on size
    const price = size === "A3" ? 50 : 40;
    const img = productElement.querySelector("img").src;
    const title = productElement.querySelector("p").innerText;

    // Check for existing item with same id and size; increment or add new
    const existingItem = cart.find(
      (item) => item.id === id && item.size === size
    );
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ id, title, size, price, img, quantity });
    }

    // Save updated cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update UI cart count
    updateCartCount();

    // Show confirmation toast
    showToast("Added to cart!");
  }

  // Update all cart-count elements to show total number of items in cart
  function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach((el) => {
      el.textContent = totalItems;
    });
  }

  // Toast notification for user feedback
  function showToast(message, color = "#00e676") {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "30px",
      right: "30px",
      background: "#1e1e1e",
      color: color,
      padding: "15px 20px",
      borderRadius: "8px",
      fontWeight: "bold",
      boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
      zIndex: "9999",
      opacity: "0",
      pointerEvents: "none",
      transform: "translateY(20px)",
      transition: "opacity 0.4s ease, transform 0.4s ease",
    });

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "1";
      toast.style.transform = "translateY(0)";
      toast.style.pointerEvents = "auto";
    }, 10);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(20px)";
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 400);
    }, 2000);
  }

  // Remove an item from the cart completely (optional utility)
  function removeFromCart(id, size) {
    cart = cart.filter((item) => !(item.id === id && item.size === size));
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }

  // Clear entire cart (optional utility)
  function clearCart() {
    cart = [];
    localStorage.removeItem("cart");
    updateCartCount();
  }

  // Expose cart functions globally as needed
  window.addToCart = addToCart;
  window.removeFromCart = removeFromCart;
  window.clearCart = clearCart;

  // Initialize on page load
  document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
  });
})();
