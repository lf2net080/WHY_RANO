document.querySelectorAll("[data-popup-target]").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("active");
  });
});
