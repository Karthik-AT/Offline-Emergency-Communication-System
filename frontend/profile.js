// Route Guard
if (localStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
}

// Prefill form and settings on load
window.addEventListener("DOMContentLoaded", () => {
    const currentUsername = localStorage.getItem("username");
    document.getElementById("username").value = currentUsername || "";

    // Load theme setting
    let isDark = localStorage.getItem("darkMode") === "true";
    if (localStorage.getItem("darkMode") === null && localStorage.getItem("userRole") === "admin") {
        isDark = true;
    }
    document.getElementById("darkModeToggle").checked = isDark;
    if (isDark) {
        document.body.classList.add("dark-mode");
    }

    // Load notification toggles
    document.getElementById("pushToggle").checked = localStorage.getItem("pushNotifications") === "true";
    document.getElementById("emailToggle").checked = localStorage.getItem("emailAlerts") === "true";
});

// Toggle theme dynamically
function toggleDarkTheme() {
    const isChecked = document.getElementById("darkModeToggle").checked;
    if (isChecked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("darkMode", "true");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("darkMode", "false");
    }
}

// Back to correct dashboard
function backToDashboard() {
    const role = localStorage.getItem("userRole");
    if (role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "index.html";
    }
}

// Submit Profile Changes
document.getElementById("profileForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const currentUsername = localStorage.getItem("username");
    const newUsername = document.getElementById("username").value.trim();
    const messageBox = document.getElementById("messageBox");

    const pushNotifications = document.getElementById("pushToggle").checked;
    const emailAlerts = document.getElementById("emailToggle").checked;

    messageBox.style.display = "none";
    messageBox.className = "msg-box";

    // Save toggles to Local Storage
    localStorage.setItem("pushNotifications", pushNotifications ? "true" : "false");
    localStorage.setItem("emailAlerts", emailAlerts ? "true" : "false");

    const payload = {
        currentUsername: currentUsername,
        newUsername: newUsername,
        newPassword: ""
    };

    fetch("http://localhost:8080/users/profile", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        return response.json().then(data => {
            if (!response.ok) {
                throw new Error(data.message || "Failed to update profile");
            }
            return data;
        });
    })
    .then(data => {
        // Update stored username and role
        localStorage.setItem("username", data.username);
        if (data.role) {
            localStorage.setItem("userRole", data.role);
        }
        messageBox.innerText = data.message || "Profile updated successfully! ✅";
        messageBox.classList.add("success-msg");
        messageBox.style.display = "block";
    })
    .catch(error => {
        messageBox.innerText = error.message;
        messageBox.classList.add("error-msg");
        messageBox.style.display = "block";
    });
});

// Logout Helper
function logout() {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userRole");
    localStorage.removeItem("username");
    window.location.href = "login.html";
}
