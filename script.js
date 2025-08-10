document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form from submitting
    
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let emailError = document.getElementById("emailError");
    let passError = document.getElementById("passError");

    emailError.textContent = "";
    passError.textContent = "";

    let valid = true;

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        emailError.textContent = "Please enter a valid email.";
        valid = false;
    }

    // Password validation
    if (password.length < 6) {
        passError.textContent = "Password must be at least 6 characters.";
        valid = false;
    }

    if (valid) {
        alert("Login Successful!");
    }
});
