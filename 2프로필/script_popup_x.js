// 4. X 버튼을 누르면 해당 팝업의 active를 제거한다.
document.querySelectorAll(".popup__close").forEach((closeButton) => {
  closeButton.addEventListener("click", () => {
    const popup = closeButton.closest(".popup");
    popup.classList.remove("active");
    popup.setAttribute("aria-hidden", "true");
    document.querySelector(`[data-popup-target="${popup.id}"]`)?.focus();
  });
});
