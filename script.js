const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function spawnBubbles() {
  for (let i = 0; i < 12; i++) {
    const bubble = document.createElement("div");
    bubble.classList.add("bubble");
    const size = Math.random() * 80 + 20;
    bubble.style.width = size + "px";
    bubble.style.height = size + "px";
    bubble.style.left = Math.random() * window.innerWidth + "px";
    bubble.style.bottom = "-200px";
    bubble.style.animationDuration = 8 + Math.random() * 6 + "s";
    bubble.style.animationDelay = Math.random() * 8 + "s";
    document.body.appendChild(bubble);
  }
}

if (!prefersReducedMotion) {
  spawnBubbles();
}

const themeDots = document.querySelectorAll(".theme-dot");
themeDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    document.body.dataset.theme = dot.dataset.themeOption;
    themeDots.forEach((d) => d.setAttribute("aria-checked", d === dot ? "true" : "false"));
  });
});

const passwordInput = document.getElementById("password");
const toggleBtn = document.querySelector(".toggle-password");

toggleBtn.addEventListener("click", () => {
  const showing = passwordInput.type === "text";
  passwordInput.type = showing ? "password" : "text";
  toggleBtn.setAttribute("aria-pressed", String(!showing));
  toggleBtn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  passwordInput.focus();
});

const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const usernameHint = document.getElementById("username-hint");
const passwordHint = document.getElementById("password-hint");
const loginBtn = document.getElementById("login-btn");
const btnLabel = loginBtn.querySelector(".btn-label");

function setHint(input, hint, message, ok = false) {
  hint.textContent = message;
  hint.classList.toggle("ok", ok);
  input.classList.toggle("invalid", message !== "" && !ok);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let valid = true;

  if (usernameInput.value.trim().length < 3) {
    setHint(usernameInput, usernameHint, "Username must be at least 3 characters.");
    valid = false;
  } else {
    setHint(usernameInput, usernameHint, "Looks good!", true);
  }

  if (passwordInput.value.length < 8) {
    setHint(passwordInput, passwordHint, "Password must be at least 8 characters.");
    valid = false;
  } else {
    setHint(passwordInput, passwordHint, "Looks good!", true);
  }

  if (!valid) return;

  loginBtn.disabled = true;
  btnLabel.textContent = "Logging in…";
  const spinner = document.createElement("span");
  spinner.classList.add("spinner");
  loginBtn.prepend(spinner);

  setTimeout(() => {
    spinner.remove();
    btnLabel.textContent = "Welcome back! 🎉";
    loginBtn.disabled = false;
    setTimeout(() => {
      btnLabel.textContent = "Login";
    }, 2000);
  }, 1500);
});
