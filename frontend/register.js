function toggleAdminCodeField() {
    const roleSelect = document.getElementById("role");
    const adminCodeGroup = document.getElementById("adminCodeGroup");
    const adminCodeInput = document.getElementById("adminCode");

    if (roleSelect.value === "ADMIN") {
        adminCodeGroup.style.display = "block";
        adminCodeInput.required = true;
    } else {
        adminCodeGroup.style.display = "none";
        adminCodeInput.required = false;
        adminCodeInput.value = "";
    }
}

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const role = document.getElementById("role").value;
    const adminCode = document.getElementById("adminCode").value.trim();
    const messageBox = document.getElementById("messageBox");

    messageBox.style.display = "none";
    messageBox.className = "msg-box";

    if (password !== confirmPassword) {
        messageBox.innerText = "Passwords do not match ❌";
        messageBox.classList.add("error-msg");
        messageBox.style.display = "block";
        return;
    }

    const payload = {
        username: username,
        password: password,
        role: role,
        adminCode: adminCode
    };

    fetch("http://localhost:8080/users/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        return response.json().then(data => {
            if (!response.ok) {
                throw new Error(data.message || "Registration failed");
            }
            return data;
        });
    })
    .then(data => {
        messageBox.innerText = data.message || "Registration successful!";
        messageBox.classList.add("success-msg");
        messageBox.style.display = "block";

        // Redirect to login after 1.5 seconds
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    })
    .catch(error => {
        messageBox.innerText = error.message;
        messageBox.classList.add("error-msg");
        messageBox.style.display = "block";
    });
});
