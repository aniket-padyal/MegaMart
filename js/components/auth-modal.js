import { getCurrentUser, signIn, signUp, signOut } from "../services/auth.js";

// Navbar & Modal Elements
const authLink = document.getElementById("auth-link");
const authText = document.getElementById("auth-text");
const authModal = document.getElementById("authModal");
const authForm = document.getElementById("authForm");
const closeIcon = document.getElementById("close-icon");

// Inputs & Error Spans
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const passwordInput = document.getElementById("passwordInput");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// Mode Toggle & UI Elements
const formHeading = authForm.querySelector("h2");
const subHeading = authForm.querySelector(".sub-heading");
const submitBtn = document.getElementById("authForm-btn");
const submitBtnText = submitBtn.querySelector(".btn-text");
const loginText = authForm.querySelector(".login-text");
const eyeIcon = document.getElementById("eye-icon");

let isSignUpMode = false;

function setFormMode(signUp) {
  isSignUpMode = signUp;
  clearErrors();

  if (isSignUpMode) {
    formHeading.textContent = "Create Account";
    subHeading.textContent = "Let's get started with your 30 days free trial.";
    nameInput.parentElement.style.display = "flex"; // Shows Name field
    submitBtnText.textContent = "Sign Up";
    loginText.innerHTML = `Already have an account? <a href="#">Log In</a>`;
  } else {
    formHeading.textContent = "Welcome Back";
    subHeading.textContent = "Log in to access your cart and wishlist.";
    nameInput.parentElement.style.display = "none"; // Hides Name field
    submitBtnText.textContent = "Log In";
    loginText.innerHTML = `Don't have an account? <a href="#">Sign Up</a>`;
  }
}

// 1. Open Modal or Sign Out when clicking Navbar link
if (authLink) {
  authLink.addEventListener("click", (e) => {
    e.preventDefault();
    if (getCurrentUser()) {
      signOut();
    } else {
      openModal();
    }
  });
}

function openModal() {
  setFormMode(false); // Forces Log In view (2 fields) whenever modal opens
  authModal.classList.add("active");
}

function closeModal() {
  authModal.classList.remove("active");
  authForm.reset();
  clearErrors();
}

// 2. Close Modal on 'X' click or clicking the dark background
closeIcon.addEventListener("click", closeModal);
authModal.addEventListener("click", (e) => {
  if (e.target === authModal) closeModal();
});

// 3. Toggle Password Visibility (Eye Icon)
eyeIcon.addEventListener("click", () => {
  passwordInput.type = passwordInput.type === "password" ? "text" : "password";
});

// 4. Switch between "Sign Up" and "Log In" mode
loginText.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    e.preventDefault();
    setFormMode(!isSignUpMode);
  }
});

// 5. Handle Form Submit
function clearErrors() {
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
}

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  let hasError = false;
  if (isSignUpMode && !name) {
    nameError.textContent = "Name is required";
    hasError = true;
  }
  if (!email) {
    emailError.textContent = "Email is required";
    hasError = true;
  }
  if (!password) {
    passwordError.textContent = "Password is required";
    hasError = true;
  }
  if (hasError) return;

  submitBtn.disabled = true;

  setTimeout(() => {
    const result = isSignUpMode
      ? signUp(name, email, password)
      : signIn(email, password);

    submitBtn.disabled = false;

    if (result.success) {
      closeModal();
    } else {
      passwordError.textContent = result.message;
    }
  }, 400);
});

// 6. Update Navbar Text on Load & Auth Change
function updateNavbarUI() {
  const user = getCurrentUser();
  if (authText) {
    authText.textContent = user ? `${user.name} (Sign Out)` : "Log In";
  }
}

document.addEventListener("DOMContentLoaded", updateNavbarUI);
window.addEventListener("authChanged", updateNavbarUI);
