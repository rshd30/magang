// Efek shrink header saat scroll
window.addEventListener("scroll", function () {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }
});

// Dropdown toggle (klik untuk mobile, hover tetap jalan di desktop)
document.querySelectorAll(".dropdown").forEach(drop => {
  const toggle = drop.querySelector("a");
  const menu = drop.querySelector(".dropdown-menu");
  if (!menu) return;

  toggle.addEventListener("click", e => {
    e.preventDefault();
    menu.classList.toggle("open");
  });

  document.addEventListener("click", e => {
    if (!drop.contains(e.target)) {
      menu.classList.remove("open");
    }
  });
});