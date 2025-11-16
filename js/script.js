// Switch between Login & Register
function showRegister() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
}


// LOGIN VALIDATION
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let errorMsg = document.getElementById("loginError");

    if (email === "" || password === "") {
        errorMsg.textContent = "All fields are required!";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        errorMsg.textContent = "Enter a valid email!";
        return;
    }

    if (password.length < 6) {
        errorMsg.textContent = "Password must be at least 6 characters!";
        return;
    }

    errorMsg.textContent = "";
    alert("Login Successful!");
});


// REGISTER VALIDATION
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("regName").value.trim();
    let email = document.getElementById("regEmail").value.trim();
    let pass = document.getElementById("regPassword").value.trim();
    let confirm = document.getElementById("regConfirm").value.trim();
    let errorMsg = document.getElementById("registerError");

    if (name === "" || email === "" || pass === "" || confirm === "") {
        errorMsg.textContent = "All fields are required!";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        errorMsg.textContent = "Enter a valid email!";
        return;
    }

    if (pass.length < 6) {
        errorMsg.textContent = "Password must be at least 6 characters!";
        return;
    }

    if (pass !== confirm) {
        errorMsg.textContent = "Passwords do not match!";
        return;
    }

    errorMsg.textContent = "";
    alert("Registration Successful!");
});
