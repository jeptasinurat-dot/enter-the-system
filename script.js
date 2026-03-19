const username = document.getElementById("username");
const password = document.getElementById("password");
const error = document.getElementById("error");
const loginBox = document.getElementById("loginBox");
const togglePass = document.getElementById("togglePass");

const eyeOpen = document.getElementById("eyeOpen");
const eyeClose = document.getElementById("eyeClose");

/* Toggle Password */
togglePass.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";
    eyeOpen.style.display = "none";
    eyeClose.style.display = "block";
  } else {
    password.type = "password";
    eyeOpen.style.display = "block";
    eyeClose.style.display = "none";
  }
});

/* Login */
document.getElementById("loginBtn").addEventListener("click", () => {
  if (!username.value || !password.value) {
    showError("Please fill all fields!");
  } 
  else if (username.value === "admin" && password.value === "123") {
    success();
  } 
  else {
    showError("Invalid username or password!");
  }
});

/* Error */
function showError(msg) {
  error.style.color = "#ff4d4d";
  error.textContent = msg;
  loginBox.classList.add("shake");

  setTimeout(() => {
    loginBox.classList.remove("shake");
  }, 300);
}

/* Success */
function success() {
  error.style.color = "#00ffcc";
  error.textContent = "Login successful!";

  loginBox.style.transform = "scale(1.1)";
  loginBox.style.boxShadow = "0 0 30px #00ffcc";

  setTimeout(() => {
    loginBox.style.transform = "scale(1)";
  }, 300);
}