const loveButton = document.querySelector("#loveButton");
const message = document.querySelector("#message");

loveButton.addEventListener("click", () => {
  message.classList.add("visible");

  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.bottom = "-20px";
    heart.style.fontSize = `${14 + Math.random() * 28}px`;
    heart.style.animationDuration = `${2 + Math.random() * 2}s`;

    document.body.appendChild(heart);

    heart.addEventListener("animationend", () => heart.remove());
  }

  setTimeout(() => {
    message.classList.remove("visible");
  }, 2800);
});