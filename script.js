document.getElementById("registrationForm").addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent form submission

  // Get input values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let confirmPassword = document.getElementById("confirmPassword").value.trim();
  let message = document.getElementById("message").value.trim();

  // Get error elements
  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let passwordError = document.getElementById("passwordError");
  let confirmPasswordError = document.getElementById("confirmPasswordError");
  let messageError = document.getElementById("messageError");
  let successMessage = document.getElementById("successMessage");

  // Clear previous errors
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmPasswordError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let valid = true;

  // Name validation
  if (name === "") {
    nameError.textContent = "Please enter your name.";
    valid = false;
  }

  // Email validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === "") {
    emailError.textContent = "Please enter your email.";
    valid = false;
  } else if (!email.match(emailPattern)) {
    emailError.textContent = "Please enter a valid email address.";
    valid = false;
  }

  // Password validation
  if (password === "") {
    passwordError.textContent = "Please enter a password.";
    valid = false;
  } else if (password.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters long.";
    valid = false;
  }

  // Confirm password validation
  if (confirmPassword === "") {
    confirmPasswordError.textContent = "Please confirm your password.";
    valid = false;
  } else if (password !== confirmPassword) {
    confirmPasswordError.textContent = "Passwords do not match.";
    valid = false;
  }

  // Message validation
  if (message === "") {
    messageError.textContent = "Please enter a message.";
    valid = false;
  }

  // If all fields are valid
  if (valid) {
    successMessage.textContent = "✅ Form submitted successfully!";
    document.getElementById("registrationForm").reset();
  }
});
