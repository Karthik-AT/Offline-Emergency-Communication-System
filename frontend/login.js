document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const usernameInput = document.getElementById("username").value.trim();
    const passwordInput = document.getElementById("password").value.trim();
    const errorBox = document.getElementById("errorBox");

    errorBox.style.display = "none";

    const payload = {
        username: usernameInput,
        password: passwordInput
    };

    fetch("http://localhost:8080/users/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        return response.json().then(data => {
            if (!response.ok) {
                throw new Error(data.message || "Invalid username or password");
            }
            return data;
        });
    })
    .then(data => {
        localStorage.setItem("userRole", data.role); // "admin" or "user"
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", data.username);

        if (data.role === "admin") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "index.html";
        }
    })
    .catch(error => {
        errorBox.innerText = error.message;
        errorBox.style.display = "block";
    });
});

// If already logged in, redirect to correct page
window.addEventListener("DOMContentLoaded", () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const role = localStorage.getItem("userRole");

    if (isLoggedIn === "true") {
        if (role === "admin") {
            window.location.href = "admin.html";
        } else if (role === "user") {
            window.location.href = "index.html";
        }
    }
});
