// Registration validation
document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  let username = document.getElementById("username").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters long!");
    return;
  }

  alert("Registration successful!");
  this.reset();
});

// Login validation
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  if (email === "" || password === "") {
    alert("Please fill in all fields!");
  } else {
    alert("Login successful!");
  }
});
function replacePage() {
    window.location.replace('D:\Parikshith\Codes\HTML\Assignment-3\payment.html');
}