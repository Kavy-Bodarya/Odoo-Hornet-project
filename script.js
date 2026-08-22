// ========================================
// GLOBALTROTTERS LOGIN JAVASCRIPT
// ========================================


// Get the login form
const loginForm = document.getElementById("loginForm");

// Get signup link
const signupLink = document.getElementById("signupLink");

// Get forgot password link
const forgotPassword = document.getElementById("forgotPassword");


// ========================================
// LOGIN
// ========================================

loginForm.addEventListener("submit", function (event) {

    // Stop the page from refreshing
    event.preventDefault();

    // Get values from input fields
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Basic validation
    if (email === "" || password === "") {
        alert("Please enter both email and password.");
        return;
    }

    // Simple email validation
    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    // For now, we are only demonstrating the frontend.
    // Later this will connect to your Flask backend.

    alert("Login successful! Welcome to GlobalTrotters 🌍");

    // Later we will redirect to:
    // window.location.href = "dashboard.html";

});


// ========================================
// SIGNUP
// ========================================

signupLink.addEventListener("click", function (event) {

    event.preventDefault();

    alert("Signup page will be available soon! 🚀");

    // Later:
    // window.location.href = "signup.html";

});


// ========================================
// FORGOT PASSWORD
// ========================================

forgotPassword.addEventListener("click", function (event) {

    event.preventDefault();

    const email = prompt("Enter your email address:");

    if (email === null || email.trim() === "") {
        return;
    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }

    alert(
        "Password reset instructions will be sent to " +
        email +
        " 📧"
    );

});