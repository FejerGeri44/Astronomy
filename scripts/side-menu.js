document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-icon");
  const sideMenu = document.getElementById("sideMenu");
  const closeBtn = document.querySelector(".sidebar-close");

  toggle.addEventListener("click", () => {
    sideMenu.classList.toggle("active");
  });

  closeBtn.addEventListener("click", () => {
    sideMenu.classList.remove("active");
  });
});
