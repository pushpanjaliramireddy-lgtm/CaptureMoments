// Customer Registration

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const phone = document.getElementById("phone").value;
        const password = document.getElementById("password").value;

        let users = getData("customers");

        if (users.some(u => u.email === email)) {
            document.getElementById("registerMessage").textContent =
                "This email is already registered.";
            return;
        }

        users.push({name, email, phone, password});
        saveData("customers", users);

        document.getElementById("registerMessage").textContent =
            "Registration successful! Please login.";

        registerForm.reset();
    });
}

// Customer Login

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = getData("customers");
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem("loggedCustomer", JSON.stringify(user));
            document.getElementById("loginMessage").textContent =
                "Login successful! Opening your bookings...";
            setTimeout(() => location.href = "my-bookings.html", 800);
        } else {
            document.getElementById("loginMessage").textContent =
                "Incorrect email or password. Please register first.";
        }
    });
}