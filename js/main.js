// THEME
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  if(document.body.dataset.theme==="dark"){
    document.body.dataset.theme="light";
    localStorage.setItem("theme","light");
  } else {
    document.body.dataset.theme="dark";
    localStorage.setItem("theme","dark");
  }
});

// CART
function addToCart(name, price){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({name,price});
  localStorage.setItem("cart",JSON.stringify(cart));
  alert(`${name} added to cart`);
}

// INIT
document.addEventListener("DOMContentLoaded", ()=>{
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.dataset.theme = savedTheme;
  applyLang();
});

