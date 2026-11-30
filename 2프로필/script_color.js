// 1. 클릭한 실습 버튼에 active를 붙여 글자를 빨간색으로 바꾼다.
document.querySelectorAll(".back button").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.add("active");
  });
});
