const toggleBtn = document.getElementById("toggleBtn");
const toggleIcon = document.getElementById("toggleIcon");
const sidebar = document.getElementById("sidebar");

toggleBtn.addEventListener("click", () => {
  if (sidebar.classList.contains("active")) {
    toggleIcon.classList.replace("fa-times", "fa-bars");
    sidebar.classList.remove("active");
    toggleIcon.style.cssText =
      "font-size: 24px; color: #fff; transition: all 0.4s ease; transform: rotate(0deg); transform-origin: center center; bgackground: #111;";
  } else {
    toggleIcon.classList.replace("fa-bars", "fa-times");
    sidebar.classList.add("active");
    toggleIcon.style.cssText =
      "font-size: 24px; color: #fff; transition: all 0.4s ease; transform: rotate(90deg); transform-origin: center center; bgackground: #111;";
  }
});
