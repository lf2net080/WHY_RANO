// 3. 버튼과 연결된 팝업에 active를 붙여 연다.
document.querySelectorAll(".back button[data-popup-target]").forEach((button) => {
  button.addEventListener("click", () => {
    const popup = document.getElementById(button.dataset.popupTarget);
    if (!popup) return;

    popup.classList.add("active");
    popup.setAttribute("aria-hidden", "false");
    popup.querySelector(".popup__close").focus();
  });
});
