//Total cart items
let totalCartItems = 0;
const cartCount = document.querySelector(".cart-quantity");

//Total price
let total = 0;
const totalPrice = document.querySelector(".total");

//Add to cart
let addToCart = document.querySelectorAll(".add-to-cart");

//Increase and decrease quantity
let increment_decrement_section = document.querySelectorAll(
  ".increment_decrement"
);

const confirmSection = document.querySelector(".confirm-section");

//Objects of product info
const productList = [
  { name: "Waffle with Berries", price: 6.5 },
  { name: "Vanilla Bean Crème Brûlée", price: 7.0 },
  { name: "Macaron Mix of Five", price: 8.0 },
  { name: "Classic Tiramisu", price: 5.5 },
  { name: "Pistachio Baklava", price: 4.0 },
  { name: "Lemon Meringue Pie", price: 5.0 },
  { name: "Red Velvet Cake", price: 4.5 },
  { name: "Salted Caramel Brownie", price: 4.5 },
  { name: "Vanilla Panna Cotta", price: 6.5 },
];

function startNewOrder() {
  // Reset all increment and decrement btns
  const increment_decrement_sections = document.querySelectorAll(
    ".increment_decrement"
  );
  const addToCartButtons = document.querySelectorAll(".add-to-cart");

  increment_decrement_sections.forEach((incDec, i) => {
    incDec.classList.add("hidden");
    addToCartButtons[i].style.display = "flex";
    addToCartButtons[i].removeAttribute("data-removed");
  });

  // Clear cart items
  const cartItems = document.querySelectorAll(".flex-cart-item");
  cartItems.forEach((item) => item.remove());

  document.querySelector(".empty").classList.remove("hidden");
  document.querySelector(".confirm-section").classList.add("hidden");

  // Remove the confirmation modal and overlay
  document.querySelector(".confirmation-modal").classList.add("hidden");
  document.querySelector(".overlay").classList.add("hidden");

  // Clear the confirmed orders from the modal
  const confirmedOrders = document.querySelector(".confirmed-orders");
  confirmedOrders.innerHTML = "";

  // Reset total and total cart items
  totalCartItems = 0;
  total = 0;

  if (cartCount) cartCount.textContent = totalCartItems;
  if (totalPrice) totalPrice.textContent = `$${total.toFixed(2)}`;
}

function confirmOrders() {
  document.querySelector(".confirmation-modal").classList.remove("hidden");
  document.querySelector(".overlay").classList.remove("hidden");

  const confirmedOrders = document.querySelector(".confirmed-orders");
  confirmedOrders.innerHTML = "";

  // Get all cart items and display them
  const cartItems = document.querySelectorAll(".flex-cart-item");

  if (cartItems.length === 0) {
    return;
  }

  cartItems.forEach((cartItem) => {
    const product_name = cartItem.querySelector("p").textContent;
    const product_quantity = cartItem.querySelector(".number-flex p:nth-child(1)").textContent;
    const product_price = cartItem.querySelector(".number-flex p:nth-child(2)").textContent;
    const productPQ = cartItem.querySelector(".number-flex p:nth-child(3)").textContent;

    const confirmed_product = document.createElement("div");
    confirmed_product.style.borderBottom = "1px solid #f0e7e7ff";
    confirmedOrders.appendChild(confirmed_product);

    const confirmed_Thumbnail = document.createElement("img");
    confirmed_Thumbnail.style.width = "70px";
    confirmed_Thumbnail.style.marginTop = "12px";
    confirmed_Thumbnail.style.borderRadius = "0.5em";
    confirmed_product.appendChild(confirmed_Thumbnail);

    const confirmed_productName = document.createElement("p");
    confirmed_productName.style.fontWeight = "500";
    confirmed_productName.style.fontSize = "14px";
    confirmed_productName.style.color = "hsl(14, 65%, 9%)";
    confirmed_product.appendChild(confirmed_productName);

    const confirmed_productQty = document.createElement("p");
    confirmed_productQty.style.color = "hsl(14, 86%, 42%)";
    confirmed_productQty.style.fontWeight = "500";
    confirmed_productQty.style.fontSize = "14px";
    confirmed_product.appendChild(confirmed_productQty);

    const confirmed_productPrice = document.createElement("p");
    confirmed_productPrice.style.color = "hsl(14, 25%, 72%)";
    confirmed_productPrice.style.fontSize = "14px";
    confirmed_product.appendChild(confirmed_productPrice);

    const confirmed_PQ = document.createElement("p");
    confirmed_PQ.style.color = "hsl(14, 65%, 9%)";
    confirmed_PQ.style.fontWeight = "500";

    //Layout
    const flex_container = document.createElement("div");
    flex_container.classList.add("confirmed-flex");

    const wrapper1 = document.createElement("div");
    wrapper1.classList.add("flex-child-wrapper");
    wrapper1.appendChild(confirmed_Thumbnail);
    wrapper1.appendChild(confirmed_productName);
    wrapper1.appendChild(confirmed_productQty);
    wrapper1.appendChild(confirmed_productPrice);

    const wrapper2 = document.createElement("div");
    wrapper2.appendChild(confirmed_PQ);

    flex_container.appendChild(wrapper1);
    flex_container.appendChild(wrapper2);

    const childWrapper1 = document.createElement("div");
    childWrapper1.appendChild(confirmed_Thumbnail);

    const childWrapper2 = document.createElement("div");
    childWrapper2.appendChild(confirmed_productName);
    childWrapper2.appendChild(confirmed_productQty);
    childWrapper2.appendChild(confirmed_productPrice);

    wrapper1.appendChild(childWrapper1);
    wrapper1.appendChild(childWrapper2);

    const num_flex = document.createElement("div");
    num_flex.classList.add("flex-digits");
    num_flex.appendChild(confirmed_productQty);
    num_flex.appendChild(confirmed_productPrice);
    childWrapper2.appendChild(num_flex);

    confirmed_product.appendChild(flex_container);

    // Set values
    confirmed_productName.textContent = product_name;
    confirmed_productQty.textContent = product_quantity;
    confirmed_productPrice.textContent = product_price;
    confirmed_PQ.textContent = productPQ;

    //Update Thumbnails
    if (product_name.includes("Waffle")) {
      confirmed_Thumbnail.src = "./assets/images/image-waffle-thumbnail.jpg";
    } else if (product_name.includes("Crème Brûlée")) {
      confirmed_Thumbnail.src = "assets/images/image-creme-brulee-thumbnail.jpg";
    } else if (product_name.includes("Macaron")) {
      confirmed_Thumbnail.src = "assets/images/image-macaron-thumbnail.jpg";
    } else if (product_name.includes("Tiramisu")) {
      confirmed_Thumbnail.src = "assets/images/image-tiramisu-thumbnail.jpg";
    } else if (product_name.includes("Baklava")) {
      confirmed_Thumbnail.src = "assets/images/image-baklava-thumbnail.jpg";
    } else if (product_name.includes("Pie")) {
      confirmed_Thumbnail.src = "assets/images/image-meringue-thumbnail.jpg";
    } else if (product_name.includes("Cake")) {
      confirmed_Thumbnail.src = "assets/images/image-cake-thumbnail.jpg";
    } else if (product_name.includes("Brownie")) {
      confirmed_Thumbnail.src = "assets/images/image-brownie-thumbnail.jpg";
    } else if (product_name.includes("Panna Cotta")) {
      confirmed_Thumbnail.src = "assets/images/image-panna-cotta-thumbnail.jpg";
    }
  });

  //Confirmed total section
  const confirmed_total_section = document.createElement("div");
  confirmed_total_section.classList.add("confirm-order-total");

  const totalLabel = document.createElement("p");
  totalLabel.textContent = "Order total";
  totalLabel.style.margin = "0";

  const confirmed_total = document.createElement("p");
  confirmed_total.classList.add("confirm-total-value");
  confirmed_total.textContent = `$${total.toFixed(2)}`;
  confirmed_total.style.fontSize = "20px";
  confirmed_total.style.fontWeight = "700";
  confirmed_total.style.margin = "0";

  confirmed_total_section.appendChild(totalLabel);
  confirmed_total_section.appendChild(confirmed_total);
  confirmedOrders.appendChild(confirmed_total_section);
}

const confirmBtn = document.querySelector(".confirmation");
confirmBtn.addEventListener("click", confirmOrders);

const startBtn = document.querySelector(".new-order");
startBtn.addEventListener("click", startNewOrder);

//Loop th
for (let i = 0; i < addToCart.length; i++) {
  const item = addToCart[i];
  const incDec = increment_decrement_section[i];

  //Update cart
  function updateCart() {
    document.querySelector(".empty").classList.add("hidden");
    
    //Remove the add to cart button and replace it with the increment_decrement button when add to cart is clicked
    item.style.display = "none";
    incDec.classList.remove("hidden");

    //Create cart properties and styling
    const cart = document.querySelector(".cart");

    //Parent container
    const cartItems = document.createElement("div");
    cartItems.classList.add("flex-cart-item");

    cartItems.style.borderBottom = "1px solid #f0e7e7ff";
    cart.append(cartItems);

    //Each product container
    const cart_item_info = document.createElement("div");
    cart_item_info.style.lineHeight = 0.4;
    cartItems.appendChild(cart_item_info);

    //Product name element
    const product_name = document.createElement("p");
    product_name.style.fontWeight = "500";

    product_name.style.color = "hsl(14, 65%, 9%)";
    cart_item_info.appendChild(product_name);

    //Flex quantity, price and price quantity
    const number_flex = document.createElement("div");

    //Product quantity element
    const product_quantity = document.createElement("p");
    product_quantity.style.color = "hsl(14, 86%, 42%)";

    product_quantity.style.fontWeight = "500";
    number_flex.appendChild(product_quantity);

    //Product price element
    const product_price = document.createElement("p");
    product_price.style.color = "hsl(14, 25%, 72%)";
    number_flex.appendChild(product_price);

    //Price quantity element
    const productPQ = document.createElement("p");
    productPQ.style.fontWeight = "500";

    productPQ.style.color = "hsl(12, 20%, 44%)";
    number_flex.appendChild(productPQ);

    number_flex.classList.add("number-flex");
    cart_item_info.appendChild(number_flex);

    //Close image
    const close = document.createElement("img");
    close.classList.add("remove-img");
    close.src = "./assets/images/icon-remove-item.svg";

    cartItems.appendChild(close);

    //Product info function
    function updateProductInfo(pn, pq, pp) {
      product_name.textContent = pn;
      product_quantity.textContent = `${pq}x`;
      product_price.textContent = `@${pp.toFixed(2)}`; //Constant
      productPQ.textContent = `$${(pq * pp).toFixed(2)}`;
    }

    //Cart count
    function updateCartCount() {
      if (cartCount) {
        cartCount.textContent = totalCartItems;
      }

      if (totalCartItems >= 1) {
        cart.appendChild(confirmSection);
        confirmSection.classList.remove("hidden");
      } else {
        confirmSection.classList.add("hidden");
      }
    }

    totalCartItems++;
    updateCartCount();
    total += productList[i].price;
    updateTotalPrice();

    function updateTotalPrice() {
      if (totalPrice) {
        totalPrice.textContent = `$${total.toFixed(2)}`;
      }
    }

    //Update items
    const updateItems = function () {
      //Product price * quantity
      let quantity = 1;

      const increment = incDec.querySelector("#increment");
      const decrement = incDec.querySelector("#decrement");
      const counter = incDec.querySelector("#quantity");

      counter.textContent = quantity; //Default quantity should be one

      function increaseQuantity() {
        counter.textContent = ++quantity;
        product_quantity.textContent = `${quantity}x`;
        productPQ.textContent = `$${(productList[i].price * quantity).toFixed(
          2
        )}`;

        totalCartItems++;
        updateCartCount();
        total += productList[i].price;
        updateTotalPrice();
      }

      function decreaseQuantity() {
        if (quantity > 1) {
          //Product quantity cannot be less than one
          counter.textContent = --quantity;
          product_quantity.textContent = `${quantity}x`;
          productPQ.textContent = `$${(productList[i].price * quantity).toFixed(
            2
          )}`;

          totalCartItems--;
          updateCartCount();
          total -= productList[i].price;
          updateTotalPrice();
        }
      }

      increment.addEventListener("click", increaseQuantity);
      decrement.addEventListener("click", decreaseQuantity);

      incDec.increaseQuantity = increaseQuantity;
      incDec.decreaseQuantity = decreaseQuantity;

      //Update product info
      if (item.id.includes("waffle")) {
        updateProductInfo(productList[0].name, quantity, productList[0].price);
      } else if (item.id.includes("creme-brulee")) {
        updateProductInfo(productList[1].name, quantity, productList[1].price);
      } else if (item.id.includes("macaron")) {
        updateProductInfo(productList[2].name, quantity, productList[2].price);
      } else if (item.id.includes("tiramisu")) {
        updateProductInfo(productList[3].name, quantity, productList[3].price);
      } else if (item.id.includes("baklava")) {
        updateProductInfo(productList[4].name, quantity, productList[4].price);
      } else if (item.id.includes("pie")) {
        updateProductInfo(productList[5].name, quantity, productList[5].price);
      } else if (item.id.includes("cake")) {
        updateProductInfo(productList[6].name, quantity, productList[6].price);
      } else if (item.id.includes("brownie")) {
        updateProductInfo(productList[7].name, quantity, productList[7].price);
      } else if (item.id.includes("panna-cotta")) {
        updateProductInfo(productList[8].name, quantity, productList[8].price);
      }
    };

    updateItems();

    //Delete item
    function remove_item() {
      const currentQty = parseInt(product_quantity.textContent);
      totalCartItems -= currentQty;
      total -= productList[i].price * currentQty;

      // Remove the entire cart item element
      cartItems.remove();

      const increment = incDec.querySelector("#increment");
      const decrement = incDec.querySelector("#decrement");
      increment.removeEventListener("click", incDec.increaseQuantity);
      decrement.removeEventListener("click", incDec.decreaseQuantity);

      item.style.display = "flex";
      incDec.classList.add("hidden");

      // Mark this item as removed by setting a custom attribute
      item.setAttribute("data-removed", "true");

      updateCartCount();
      updateTotalPrice();

      // Show empty cart message if no items left
      if (totalCartItems === 0) {
        document.querySelector(".empty").classList.remove("hidden");
      }
    }
    close.addEventListener("click", remove_item);

  }
  item.addEventListener("click", updateCart);
}
