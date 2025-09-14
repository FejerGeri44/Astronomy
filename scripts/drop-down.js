const dropdown = document.querySelector(".theme-dropdown");
const toggleButton = dropdown.querySelector(".dropdown-toggle");
const arrow = toggleButton.querySelector(".arrow");

toggleButton.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdown.classList.toggle("active");
});

document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove("active");
  }
});
