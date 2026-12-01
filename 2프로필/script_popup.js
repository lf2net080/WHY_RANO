document.querySelectorAll("[data-popup-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const popup = document.getElementById(button.dataset.popupTarget);
    if (!popup) return;

    popup.classList.add("active");
    popup.setAttribute("aria-hidden", "false");
    popup._opener = button;
    popup.querySelector(".popup__close").focus();
  });
});
