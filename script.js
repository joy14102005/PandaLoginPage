const passwordInput = document.getElementById("password");
const panda = document.querySelector(".panda");

passwordInput.addEventListener("focus", () => {
  panda.classList.add("cover-eyes");
});

passwordInput.addEventListener("blur", () => {
  panda.classList.remove("cover-eyes");
});
