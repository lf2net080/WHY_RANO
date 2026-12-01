document.querySelectorAll(".popup__close").forEach((closeButton) => {
  closeButton.addEventListener("click", () => {
    const popup = closeButton.closest(".popup");
    popup.classList.remove("active");
    popup.setAttribute("aria-hidden", "true");
    popup._opener?.focus();
  });
});
